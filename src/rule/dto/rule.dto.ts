import {
  IsNotEmpty,
  IsString,
  IsInt,
  IsPositive,
  Min,
  Max,
  IsBoolean,
  IsUUID,
} from 'class-validator';

export class CreateRuleDto {
  @IsString()
  @IsNotEmpty()
  formula: string;

  @IsString()
  @IsNotEmpty()
  failReason: string;
}

export class GetRuleDTO {
  @IsUUID()
  id: string;

  @IsString()
  @IsNotEmpty()
  formula: string;

  @IsString()
  @IsNotEmpty()
  failReason: string;
}


