import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../../app.module'

describe('RoleController (e2e)', () => {
    let app: INestApplication;

    beforeAll(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();

        app = moduleFixture.createNestApplication();
        await app.init();
    });

    afterAll(async () => {
        await app.close();
    });

    it('Should create a rule: success', async () => {
        const response = await request(app.getHttpServer())
            .post('/rule')
            .send([
                {
                    // TODO just added random number
                    formula: `monthlyIncome > (reqAmount / loanTermInMonth) * ${Math.round(Math.random() * 100)}`,
                    failReason: `Monthly income is low`
                },
                {
                    formula: `creditScore >= ${Math.round(Math.random() * 100)}`,
                    failReason: `Credit score too loo`
                }
            ])
            .expect(201);

        expect(response.body.success).toBeTruthy()
        expect(response.body.data.ruleIds.length).toBe(2)
    });

    it('Should get rule by id: success', async () => {
        const response = await request(app.getHttpServer())
            .get('/rule')
            .expect(200);
        expect(response.body.length).toBeGreaterThanOrEqual(2)
    });
});
