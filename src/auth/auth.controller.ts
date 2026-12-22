
import {
  Controller,
  Post,
  Body,
  Res,
  UseGuards,
  Req,
  UnauthorizedException,
} from '@nestjs/common';
//import { JwtAuthGuard } from './guards/jwt-auth.guard.js';

import { AuthService } from './auth.service.js';
import { SignupDto } from './dto/signup.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { RefreshTokenDto } from './dto/refresh-token.dto.js';
import { LocalAuthGuard } from './guards/local-auth.guard.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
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

  // Login
  @Post('login')
  @ApiBody({ type: LoginDto })
  @UseGuards(LocalAuthGuard)
  async login(
    @Req() req: any,
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.authService.login(req.user);

    console.log(
      'Refresh token generated:',
      !!result.refresh_token,
    );

    // Access Token Cookie
    res.cookie('accessToken', result.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 15 * 60 * 1000,
      path: '/bharati',
    });

    // Refresh Token Cookie
    res.cookie('refreshToken', result.refresh_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/bharti',
    });

    // Debug: Check cookie names
    const cookies = res.getHeader('Set-Cookie');

    console.log(
      'Cookie names:',
      Array.isArray(cookies)
        ? cookies.map((cookie) => cookie.split('=')[0])
        : cookies,
    );

    return {
      message: result.message,
      user: result.user,
    };
  }

  // Refresh Access Token
  @Post('refresh')
  async refreshAccessToken(
    @Req() req: any,
    @Res({ passthrough: true }) res: Response,
  ) {
    const refreshToken = req.cookies?.refreshToken;

    if (!refreshToken) {
      throw new UnauthorizedException('Refresh token not found');
    }

    const result = await this.authService.refreshAccessToken({
      refreshToken,
    });

    res.cookie('accessToken', result.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 15 * 60 * 1000,
      path: '/',
    });

    return {
      message: result.message,
    };
  }
  @Post('logout')
@UseGuards(JwtAuthGuard)
async logout(
  @Req() req: any,
  @Res({ passthrough: true }) res: Response,
) {
  // Step 1: Database se refresh token remove karna
  await this.authService.logout(req.user.sub);

  // Step 2: Access token cookie clear karna
  res.clearCookie('accessToken', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  });

  // Step 3: Refresh token cookie clear karna
  res.clearCookie('refreshToken', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/auth/refresh/',
  });

  return {
    message: 'Logout successful',
  };
}
}
