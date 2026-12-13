import { JwtService } from '@nestjs/jwt';
import { vi } from 'vitest';
import { AuthGuard } from './auth.guard.js';
import { UsersService } from '../../users/users.service.js';

describe('AuthGuard', () => {
  it('should be defined', () => {
    const guard = new AuthGuard(
      { verifyAsync: vi.fn() } as unknown as JwtService,
      { find: vi.fn() } as unknown as UsersService,
    );
    expect(guard).toBeDefined();
  });
});
