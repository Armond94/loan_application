import { Injectable } from '@nestjs/common';
import { ChatGPTAdapter } from "libs/common/adapters/ai/chatgpt.adapter"
import { GeocodingAdapter } from "libs/common/adapters/geocoding/osrm.adapter"
import { CrimeAdapter } from "libs/common/adapters/crime/crime.adapter"
import { formatCrimeBreakdown } from "../helpers/crime.helper";
import {CriminalRateResponseDto} from "../dto/crime.dto";

@Injectable()
export class CrimeService {
  constructor(
    private chatGPTAdapter: ChatGPTAdapter,
    private geocodingAdapter: GeocodingAdapter,
    private crimeometerAdapter: CrimeAdapter,
  ) {}

  async getCrimeInfo(text: string): Promise<CriminalRateResponseDto[]> {
    try {
      const address = await this.chatGPTAdapter.extractAddressFromText(text);
      const zipCode = await this.geocodingAdapter.getZipCode(address)
      const crimeDataZylalab = await this.crimeometerAdapter.getCrimeStatsFromZyla(zipCode)

      return formatCrimeBreakdown(crimeDataZylalab)
    } catch (error) {
      throw new Error(`Crime info lookup failed: ${error.message}`);
    }
  }
  
}
