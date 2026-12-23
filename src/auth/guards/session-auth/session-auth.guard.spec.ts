import { SessionAuthGuard } from './session-auth.guard.js';

describe('SessionAuthGuard', () => {
  it('should be defined', () => {
    expect(new SessionAuthGuard()).toBeDefined();
  });
});
