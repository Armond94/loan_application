import { IsString, IsNotEmpty } from 'class-validator';

export class ExtractAddressDto {
  @IsString()
  @IsNotEmpty()
  text: string;
}

type CrimeBreakdownDTO = {
  category: string;
  totalRate: string;
  grade: string;
  breakdown: Record<string, string>;
};

export class CriminalRateResponseDto {
  address: string;
  criminalRateInfo: string;
  breakdown: CrimeBreakdownDTO[];
}
