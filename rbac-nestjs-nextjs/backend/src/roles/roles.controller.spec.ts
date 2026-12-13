import { Test, TestingModule } from '@nestjs/testing';
import { vi } from 'vitest';
import { RolesController } from './roles.controller.js';
import { RolesService } from './roles.service.js';
import { AuthGuard } from '../guards/auth/auth.guard.js';

describe('RolesController', () => {
  let controller: RolesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RolesController],
      providers: [
        {
          provide: RolesService,
          useValue: {
            findAll: vi.fn(),
            find: vi.fn(),
            create: vi.fn(),
            update: vi.fn(),
            delete: vi.fn(),
            syncPermssions: vi.fn(),
            syncUsers: vi.fn(),
            getUsersByRole: vi.fn(),
          },
        },
      ],
    })
      .overrideGuard(AuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<RolesController>(RolesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
