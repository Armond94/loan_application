import { Controller, Post, UseGuards, Body } from '@nestjs/common';
import { CrimeService } from './services/crime.service';
import { FirebaseAuthGuard } from "libs/common/guards/firebase-auth.guard";
import {ExtractAddressDto, CriminalRateResponseDto} from './dto/crime.dto';

// @UseGuards(FirebaseAuthGuard)
@Controller('/crime')
export class CrimeController {
  constructor(private crimeService: CrimeService) {}

  @Post('/crime-info')
  async getCrimeInfo(@Body() body: ExtractAddressDto): Promise<CriminalRateResponseDto[]> {
    return this.crimeService.getCrimeInfo(body.text);
  }
}
