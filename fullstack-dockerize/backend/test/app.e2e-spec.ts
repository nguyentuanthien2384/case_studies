import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module.js';
import { PrismaService } from './../src/prisma.service.js';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
  });

  it('/api (GET)', async () => {
    const res = await request(app.getHttpServer()).get('/api').expect(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(3);
    expect(
      res.body.some((u: { email: string }) => u.email === 'user1@gmail.com'),
    ).toBe(true);
  });

  it('/api/auth/login & /api/auth/profile', async () => {
    const loginRes = await request(app.getHttpServer())
      .post('/api/auth/login')
      .send({ email: 'user1@gmail.com', password: '123456' })
      .expect(201);

    expect(loginRes.body.success).toBe(true);
    expect(loginRes.body.data?.accessToken).toBeTruthy();

    const profileRes = await request(app.getHttpServer())
      .get('/api/auth/profile')
      .set('Authorization', `Bearer ${loginRes.body.data.accessToken}`)
      .expect(200);

    expect(profileRes.body.email).toBe('user1@gmail.com');
  });

  afterEach(async () => {
    if (app) {
      await app.get(PrismaService).$disconnect();
      await app.close();
    }
  });
});
