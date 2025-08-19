import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { LoanRepository } from 'libs/data-layer/repositories/typeorm/loan.repository'
import { LoanEntity } from 'libs/data-layer/entities/typeorm/loan.entity'
import { ApplyLoanDto, ApplyLoanRules, LoanDetailsResponseDto } from '../dto/loan.dto';
import { CrimeService } from "../../crime/services/crime.service";
import { extractCrimeGradeNumber, loanEntityResponseDTO } from "../helpers/loan.helper";
import { RuleService } from "../../rule/services/rule.service";

@Injectable()
export class LoanService {
  constructor(
      private readonly loanRepository: LoanRepository,
      private readonly ruleService: RuleService,
      private readonly crimeService: CrimeService
  ) {}

  async applyRules(applyLoanDto: ApplyLoanDto): Promise<ApplyLoanRules> {
    const rules = await this.ruleService.getRules();

    for (const rule of rules) {
      const { formula, failReason } = rule;

      try {
        const context = {
          monthlyIncome: applyLoanDto.monthlyIncome,
          creditScore: applyLoanDto.creditScore,
          reqAmount: applyLoanDto.requestedAmount,
          loanTermInMonth: applyLoanDto.loanTermMonths,
        };

        const pass = Function(...Object.keys(context), `return ${formula};`)(
            ...Object.values(context),
        );

        if (!pass) {
          return {
            eligible: false,
            reason: failReason,
          };
        }
      } catch (err) {
        throw new InternalServerErrorException('Rule evaluation failed');
      }
    }

    return {
      eligible: true,
      reason: 'Passed all checks',
    };
  }

  async applyLoan(applyLoanDto: ApplyLoanDto): Promise<LoanEntity> {
    try {
      const ruleResult = await this.applyRules(applyLoanDto);

      if (!ruleResult.eligible) {
        const loan = this.loanRepository.create({
          ...applyLoanDto,
          crimeGrade: null,
          eligible: false,
          reason: ruleResult.reason,
        });
        return await this.loanRepository.save(loan);
      }

      const prompt = `hey can you give crime info ${applyLoanDto.address} for this address ?`;
      const crimeInfo = await this.crimeService.getCrimeInfo(prompt);
      const crimeGrade = extractCrimeGradeNumber(crimeInfo);

      const loan = this.loanRepository.create({
        ...applyLoanDto,
        crimeGrade,
        eligible: true,
        reason: ruleResult.reason,
      });
      return await this.loanRepository.save(loan);
    } catch (error) {
      throw new InternalServerErrorException('Failed to apply for loan');
    }
  }

  async getLoanDetails(id: string): Promise<LoanDetailsResponseDto> {
    try {
      const loan = await this.loanRepository.findById(+id);
      if (!loan) {
        throw new NotFoundException(`Loan with ID ${id} not found`);
      }

      return loanEntityResponseDTO(loan);
    } catch (error) {
      throw error instanceof NotFoundException ? error : new InternalServerErrorException('Failed to retrieve loan details');
    }
  }
}

