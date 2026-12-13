import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { vi } from 'vitest';
import { ProductsService } from './products.service.js';
import { PrismaService } from '../prisma.service.js';

describe('ProductsService', () => {
  let service: ProductsService;
  let prismaMock: {
    product: {
      findMany: ReturnType<typeof vi.fn>;
      findUnique: ReturnType<typeof vi.fn>;
      create: ReturnType<typeof vi.fn>;
      update: ReturnType<typeof vi.fn>;
      delete: ReturnType<typeof vi.fn>;
    };
  };

  beforeEach(async () => {
    prismaMock = {
      product: {
        findMany: vi.fn(),
        findUnique: vi.fn(),
        create: vi.fn(),
        update: vi.fn(),
        delete: vi.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        {
          provide: PrismaService,
          useValue: prismaMock,
        },
      ],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return product when found', async () => {
    const product = { id: 1, name: 'Item 1', price: 100 };
    prismaMock.product.findUnique.mockResolvedValue(product);

    await expect(service.find(1)).resolves.toEqual(product);
  });

  it('should throw NotFoundException("Product not found") when missing', async () => {
    prismaMock.product.findUnique.mockResolvedValue(null);

    await expect(service.find(999)).rejects.toThrow(
      new NotFoundException('Product not found'),
    );
  });
});
