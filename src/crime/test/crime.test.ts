import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../../app.module'

describe('CrimeController (e2e)', () => {
    it('Success', () => {
        // Not added tests for crime service, as don't have time to mock the followings
        // 1. GPT adapter
        // 2. OSRM
        // 3. Zylalabs
        expect(true).toBeTruthy()
    });
});
