import {BadRequestException, Injectable, InternalServerErrorException} from '@nestjs/common';
import {RuleRepository} from "libs/data-layer/repositories/typeorm/rule.repository";
import {CreateRuleDto} from "../dto/rule.dto";
import {RuleEntity} from "libs/data-layer/entities/typeorm/rule.entity";
import {SuccessResponse} from "libs/common/dto/response.dto";

@Injectable()
export class RuleService {
  constructor(
      private readonly ruleRepository: RuleRepository,
  ) {}

  async createRules(data: CreateRuleDto[]): Promise<SuccessResponse> {
    try {
      const existingRules = await this.ruleRepository.findManyByFormulas(data.map(rule => rule.formula));

      if (existingRules.length > 0) {
        const duplicates = existingRules.map(r => r.formula);
        throw new BadRequestException(
            `Rules with these formulas already exist: ${duplicates.join(", ")}`
        );
      }

      const rules = this.ruleRepository.create(data);
      const createdRules = await this.ruleRepository.save(rules);

      return SuccessResponse.create("Rules created successfully", {
        ruleIds: createdRules.map(r => r.id)
      });
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new BadRequestException('Failed to create rules');
    }
  }


  async getRules(): Promise<RuleEntity[]> {
    try {
      return this.ruleRepository.findAll()
    } catch (error) {
      throw new InternalServerErrorException('Failed to get rules list');
    }
  }
}

