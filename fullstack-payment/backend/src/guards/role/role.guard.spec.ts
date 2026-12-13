import { ExecutionContext, ForbiddenException } from '@nestjs/common';
import { RoleGuard } from './role.guard.js';

const createMockContext = (user: { type: string; permissions: string[] }) =>
  ({
    switchToHttp: () => ({
      getRequest: () => ({ user }),
    }),
  }) as unknown as ExecutionContext;

describe('RoleGuard', () => {
  it('should be defined', () => {
    const GuardClass = RoleGuard('posts.read');
    const guard = new GuardClass();
    expect(guard).toBeDefined();
  });

  it('should allow ADMIN user regardless of permissions', () => {
    const GuardClass = RoleGuard('posts.read');
    const guard = new GuardClass();
    expect(
      guard.canActivate(createMockContext({ type: 'ADMIN', permissions: [] })),
    ).toBe(true);
  });

  it('should allow user with required permission', () => {
    const GuardClass = RoleGuard('posts.read');
    const guard = new GuardClass();
    expect(
      guard.canActivate(
        createMockContext({ type: 'STAFF', permissions: ['posts.read'] }),
      ),
    ).toBe(true);
  });

  it('should throw ForbiddenException when user lacks permission', () => {
    const GuardClass = RoleGuard('posts.read');
    const guard = new GuardClass();
    expect(() =>
      guard.canActivate(
        createMockContext({ type: 'CLIENT', permissions: ['posts.create'] }),
      ),
    ).toThrow(ForbiddenException);
  });
});
