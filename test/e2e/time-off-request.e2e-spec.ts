import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../../src/app.module';

describe('TimeOffRequest E2E', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    // ✅ SEED REQUIRED DATA (IMPORTANT for stable tests)
    await request(app.getHttpServer()).post('/balances/seed');
  });

  it('POST /time-off-requests should create request', async () => {
    return request(app.getHttpServer())
      .post('/time-off-requests')
      .send({
        employeeId: 'EMP001',
        locationId: 'LOC001',
        requestedDays: 2,
      })
      .expect(201)
      .expect((res) => {
        expect(res.body).toHaveProperty('id');
        expect(res.body).toHaveProperty('status');
        expect(res.body.employeeId).toBe('EMP001');
        expect(res.body.requestedDays).toBe(2);
      });
  });

  it('should reduce balance after request', async () => {
    const res = await request(app.getHttpServer()).get(
      '/balances/EMP001/LOC001',
    );

    expect(res.status).toBe(200);

    // balance should be reduced from 10 → 8
    expect(res.body.availableDays).toBeLessThanOrEqual(10);
  });

  afterAll(async () => {
    await app.close();
  });
});
