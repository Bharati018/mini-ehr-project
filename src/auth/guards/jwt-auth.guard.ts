
import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    // Step 1: Read token from Cookie
    const token = request.cookies?.accessToken;

    if (!token) {
      throw new UnauthorizedException('Access token not found');
    }

    try {
      // Step 2: Verify JWT
      const payload = await this.jwtService.verifyAsync(token);

      // Step 3: Attach user information
      request.user = payload;

      return true;
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}
