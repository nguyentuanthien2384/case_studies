import { Test, TestingModule } from '@nestjs/testing';
import { vi } from 'vitest';
import { RolesService } from './roles.service.js';
import { PrismaService } from '../prisma.service.js';

describe('RolesService', () => {
  let service: RolesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolesService,
        {
          provide: PrismaService,
          useValue: {
            role: {
              findMany: vi.fn(),
              findUnique: vi.fn(),
              create: vi.fn(),
              update: vi.fn(),
              delete: vi.fn(),
            },
            rolePermission: {
              findMany: vi.fn(),
              createMany: vi.fn(),
              deleteMany: vi.fn(),
            },
            permission: {
              findFirst: vi.fn(),
              create: vi.fn(),
            },
            userRole: {
              findMany: vi.fn(),
              createMany: vi.fn(),
              deleteMany: vi.fn(),
            },
            $transaction: vi.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<RolesService>(RolesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
