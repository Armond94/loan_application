import { Controller, Post, UseGuards, Get, Body, Param} from '@nestjs/common';
import { RuleService } from './services/rule.service';
import {FirebaseAuthGuard} from "../../libs/common/guards/firebase-auth.guard";
import {CreateRuleDto, GetRuleDTO} from "./dto/rule.dto";
import {RuleEntity} from "../../libs/data-layer/entities/typeorm/rule.entity";
import {SuccessResponse} from "../../libs/common/dto/response.dto";

// @UseGuards(FirebaseAuthGuard)
@Controller('rule')
export class RuleController {
  constructor(private ruleService: RuleService) {}

  @Post('')
  async createRule(@Body() applyLoanDto: CreateRuleDto[]): Promise<SuccessResponse> {
    return this.ruleService.createRules(applyLoanDto)
  }

  @Get('')
  async getRules(): Promise<RuleEntity[]> {
    return this.ruleService.getRules()
  }

  // TODO update, delete
}
