import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { vi } from 'vitest';
import { PostsService } from './posts.service.js';
import { PrismaService } from '../prisma.service.js';

describe('PostsService', () => {
  let service: PostsService;
  let prismaMock: {
    post: {
      findMany: ReturnType<typeof vi.fn>;
      findUnique: ReturnType<typeof vi.fn>;
      create: ReturnType<typeof vi.fn>;
      update: ReturnType<typeof vi.fn>;
      delete: ReturnType<typeof vi.fn>;
    };
  };

  beforeEach(async () => {
    prismaMock = {
      post: {
        findMany: vi.fn(),
        findUnique: vi.fn(),
        create: vi.fn(),
        update: vi.fn(),
        delete: vi.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PostsService,
        {
          provide: PrismaService,
          useValue: prismaMock,
        },
      ],
    }).compile();

    service = module.get<PostsService>(PostsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return post when found', async () => {
    const post = { id: 1, title: 'Hello', content: 'World' };
    prismaMock.post.findUnique.mockResolvedValue(post);

    await expect(service.find(1)).resolves.toEqual(post);
  });

  it('should throw NotFoundException("Post not found") when missing', async () => {
    prismaMock.post.findUnique.mockResolvedValue(null);

    await expect(service.find(999)).rejects.toThrow(
      new NotFoundException('Post not found'),
    );
  });
});
