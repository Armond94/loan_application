import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';
import {ConfigService} from "@nestjs/config";

@Injectable()
export class ChatGPTAdapter {
    private openai: OpenAI;

    constructor(private configService: ConfigService) {}

    onModuleInit() {
        const openaiApiKey = this.configService.get<string>('OPENAI_API_KEY');

        this.openai = new OpenAI({
            apiKey: openaiApiKey
        });
    }
    // Extract address from text
    // Text like this "Can you give me criminal rate in X area" will return address from the text
    async extractAddressFromText(text: string): Promise<string> {
        try {
            const prompt = `Extract the address or location from the following text about criminal rates. Return only the address/location, nothing else.

Text: "${text}"

Address:`;

            const response = await this.openai.completions.create({
                model: 'gpt-3.5-turbo-instruct',
                prompt: prompt,
                max_tokens: 50,
                temperature: 0.1,
                stop: ['\n', '.', '?', '!'],
            });

            const extractedAddress = response.choices[0]?.text?.trim();
            
            if (!extractedAddress) {
                throw new Error('Failed to extract address from text');
            }

            return extractedAddress;
        } catch (error) {
            throw new Error(`Failed to extract address: ${error.message}`);
        }
    }
}
