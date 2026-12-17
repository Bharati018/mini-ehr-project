import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';

import { Request } from 'express';

type AuthenticatedRequest = Request & {
  user?: {
    id: string;
    name: string;
    role: string;
  };
};

@Injectable()
export class AuthGuard implements CanActivate {

  canActivate(context: ExecutionContext): boolean {

    const request =
      context.switchToHttp().getRequest<AuthenticatedRequest>();

    const token = request.headers.authorization;

    if (!token || !token.startsWith('Bearer ')) {
      throw new UnauthorizedException(
        'Please provide a valid token',
      );
    }

    // Demo user: practical learning ke liye
    request.user = {
      id: '101',
      name: 'Rahul Sharma',
      role: 'DOCTOR',
    };

    return true;
  }
}