import { Test, TestingModule } from '@nestjs/testing';
import { vi } from 'vitest';
import { UsersService } from './users.service.js';
import { PrismaService } from '../prisma.service.js';

describe('UsersService', () => {
  let service: UsersService;
  let prismaMock: {
    user: {
      findMany: ReturnType<typeof vi.fn>;
      findUnique: ReturnType<typeof vi.fn>;
      create: ReturnType<typeof vi.fn>;
      update: ReturnType<typeof vi.fn>;
      delete: ReturnType<typeof vi.fn>;
    };
    permission: {
      findFirst: ReturnType<typeof vi.fn>;
      create: ReturnType<typeof vi.fn>;
    };
    userPermission: {
      findMany: ReturnType<typeof vi.fn>;
      createMany: ReturnType<typeof vi.fn>;
      deleteMany: ReturnType<typeof vi.fn>;
    };
    userRole: {
      deleteMany: ReturnType<typeof vi.fn>;
    };
    order: {
      deleteMany: ReturnType<typeof vi.fn>;
    };
    $transaction: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    prismaMock = {
      user: {
        findMany: vi.fn(),
        findUnique: vi.fn(),
        create: vi.fn(),
        update: vi.fn(),
        delete: vi.fn(),
      },
      permission: {
        findFirst: vi.fn(),
        create: vi.fn(),
      },
      userPermission: {
        findMany: vi.fn(),
        createMany: vi.fn(),
        deleteMany: vi.fn(),
      },
      userRole: {
        deleteMany: vi.fn(),
      },
      order: {
        deleteMany: vi.fn(),
      },
      $transaction: vi.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: PrismaService,
          useValue: prismaMock,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should hash password on create', async () => {
    prismaMock.user.create.mockImplementation(
      async ({ data }: { data: { password?: string } }) => data,
    );

    const created = await service.create({
      name: 'Test',
      email: 'test@example.com',
      password: 'plain-password',
      status: 'ACTIVE',
      type: 'CLIENT',
    });

    expect(created.password).toBeDefined();
    expect(created.password).not.toBe('plain-password');
    expect(created.password?.startsWith('$2')).toBe(true);
  });
});
