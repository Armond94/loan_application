import { Controller, Post, UseGuards, Get, Body, Param} from '@nestjs/common';
import { LoanService } from './services/loan.service';
import {FirebaseAuthGuard} from "../../libs/common/guards/firebase-auth.guard";
import {ApplyLoanDto, LoanDetailsResponseDto} from './dto/loan.dto';
import {LoanEntity} from "../../libs/data-layer/entities/typeorm/loan.entity";

// @UseGuards(FirebaseAuthGuard)
@Controller('loan')
export class LoanController {
  constructor(private loanService: LoanService) {}

  @Post('')
  async applyLoan(@Body() applyLoanDto: ApplyLoanDto): Promise<LoanEntity> {
    return this.loanService.applyLoan(applyLoanDto)
  }

  @Get('/:id')
  async getLoan(@Param('id') id: string): Promise<LoanDetailsResponseDto> {
    return this.loanService.getLoanDetails(id)
  }
}
