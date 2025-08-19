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

export class ApplyLoanRules {
  eligible: boolean
  reason: string
}

export class ApplyLoanDto {
  @IsString()
  @IsNotEmpty()
  applicantName: string;

  @IsInt()
  @IsPositive()
  @Min(300)
  @Max(1000)
  creditScore: number;

  @IsInt()
  @IsPositive()
  @Min(0)
  monthlyIncome: number;

  @IsInt()
  @IsPositive()
  @Min(1000)
  @Max(100000)
  requestedAmount: number;

  @IsInt()
  @IsPositive()
  @Min(6)
  @Max(360)
  loanTermMonths: number;

  @IsString()
  @IsNotEmpty()
  address: string;
}

export class LoanDetailsResponseDto {
  @IsUUID()
  id: string;

  @IsString()
  @IsNotEmpty()
  applicantName: string;

  @IsBoolean()
  eligible: boolean;

  @IsString()
  @IsNotEmpty()
  reason: string;

  @IsInt()
  @IsPositive()
  creditScore: number;

  @IsInt()
  @IsPositive()
  monthlyIncome: number;

  @IsInt()
  @IsPositive()
  requestedAmount: number;

  @IsInt()
  @IsPositive()
  loanTermMonths: number;

  @IsInt()
  @IsPositive()
  @Min(1)
  @Max(10)
  crimeGrade: number;
}


