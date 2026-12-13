import { Test, TestingModule } from '@nestjs/testing';
import { vi } from 'vitest';
import { PaymentService } from './payment.service.js';
import { OrdersService } from '../orders/orders.service.js';
import { UsersService } from '../users/users.service.js';

describe('PaymentService', () => {
  let service: PaymentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PaymentService,
        {
          provide: OrdersService,
          useValue: {
            find: vi.fn(),
            updateStatus: vi.fn(),
          },
        },
        {
          provide: UsersService,
          useValue: {
            updatePlan: vi.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<PaymentService>(PaymentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
