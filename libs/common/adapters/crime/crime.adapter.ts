import axios from 'axios';
import {Injectable} from "@nestjs/common";
import {ConfigService} from "@nestjs/config";

@Injectable()
export class CrimeAdapter {
  private readonly baseUrl = 'https://api.crimeometer.com/v1/incidents/stats';
  private readonly apiKey: string;
  constructor(private configService: ConfigService) {

  }

  // TODO created account and still waiting API_KEY 😥
  // async getCrimeStats(lat: number, lng: number): Promise<any> {
  //   try {
  //     const response = await axios.post(
  //       this.baseUrl,
  //       {
  //         lat,
  //         lon: lng,
  //         distance: '1mi',
  //         datetime_ini: '2023-01-01T00:00:00.000Z',
  //         datetime_end: new Date().toISOString(),
  //         crime_types: 'all',
  //         limit: 50,
  //       },
  //       {
  //         headers: {
  //           'Content-Type': 'application/json',
  //           'x-api-key': this.apiKey,
  //         },
  //       },
  //     );
  //
  //     return response.data;
  //   } catch (error) {
  //     throw new Error(`Crimeometer API failed: ${error.message}`);
  //   }
  // }

  async getCrimeStatsFromZyla(zipCode: string) {
      try {
          const zylalabsApiKey = this.configService.get<string>('ZYLALABS_API_KEY');

          const axios = require('axios');
          const url = `https://zylalabs.com/api/6011/crime+data+by+zip+api/8066/crime+by+zip?zip=${zipCode}`

          const response = await axios.get(url, {
              headers: {
                  'Authorization': `Bearer ${zylalabsApiKey}`
              }
          })

          return response.data
      } catch (error) {
          throw new Error(`Zylalab API failed: ${error.message}`);
      }
  }
}
