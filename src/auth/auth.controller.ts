
import {
  Controller,
  Post,
  Body,
  Res,
  UseGuards,
  Req,
  
} from '@nestjs/common';
//import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { SessionAuthGuard } from './guards/session-auth/session-auth.guard.js';

import { AuthService } from './auth.service.js';
import { SignupDto } from './dto/signup.dto.js';
import { LoginDto } from './dto/login.dto.js';
//import { RefreshTokenDto } from './dto/refresh-token.dto.js';
import { LocalAuthGuard } from './guards/local-auth.guard.js';
//import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { ApiBody } from '@nestjs/swagger';

import type { Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  // Signup
  @Post('signup')
  signup(@Body() signupDto: SignupDto) {
    return this.authService.signup(signupDto);
  }

  @Post('login')
@ApiBody({ type: LoginDto })
@UseGuards(LocalAuthGuard)
async login(@Req() req: any) {

  // Create session and store user information
  req.session.user = {
    id: req.user.id,
    name: req.user.name,
    email: req.user.email,
    role: req.user.role,
  };
   console.log('Session ID:', req.sessionID);
  console.log('Session Data:', req.session);


  return {
    message: 'Login successful',
    user: req.session.user,
  };
}
  
 @Post('logout')
@UseGuards(SessionAuthGuard)
async logout(
  @Req() req: any,
  @Res({ passthrough: true }) res: Response,
) {
  return new Promise((resolve, reject) => {
    req.session.destroy((err: Error | null) => {
      if (err) {
        return reject(err);
      }

      res.clearCookie('connect.sid', {
        httpOnly: true,
        secure: false,
        path: '/',
      });

      resolve({
        message: 'Logout successful',
      });
    });
  });
}
}
