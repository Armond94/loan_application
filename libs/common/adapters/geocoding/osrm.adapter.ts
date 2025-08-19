import axios from 'axios';

export class GeocodingAdapter {
  private readonly baseUrl = 'https://nominatim.openstreetmap.org/search';

  async getCoordinates(address: string): Promise<{ lat: number; lng: number }> {
    try {
      const response = await axios.get(this.baseUrl, {
        params: {
          q: address,
          format: 'json',
          limit: 1,
        },
        headers: {
          'User-Agent': 'crime-app/1.0',
        },
      });

      if (!response.data || response.data.length === 0) {
        throw new Error('No results from geocoding API');
      }

      const { lat, lon } = response.data[0];
      return { lat: parseFloat(lat), lng: parseFloat(lon) };
    } catch (error) {
      throw new Error(`Geocoding failed: ${error.message}`);
    }
  }

  // Since crimeometer not provided API_KEY will use zylalabs and will check by zipcode
  async getZipCode(address: string): Promise<string> {
    try {
      const response = await axios.get(this.baseUrl, {
        params: {
          q: address,
          format: 'json',
          limit: 1,
          addressdetails: 1,
        },
        headers: {
          'User-Agent': 'crime-app/1.0',
        },
      });

      if (!response.data || response.data.length === 0) {
        throw new Error('No results from geocoding API');
      }

      const result = response.data[0];
      const zip = result.address?.postcode;

      if (!zip) {
        throw new Error('No ZIP code found for this address');
      }

      return zip;
    } catch (error: any) {
      throw new Error(`Geocoding failed: ${error.message}`);
    }
  }
}
