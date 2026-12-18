
import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { SignupDto } from './dto/signup.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { RefreshTokenDto } from './dto/refresh-token.dto.js';
import { LocalAuthGuard } from './guards/local-auth.guard.js';
import { UseGuards, Req } from '@nestjs/common';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('signup')
  signup(@Body() signupDto: SignupDto) {
    return this.authService.signup(signupDto);
  }
  @UseGuards(LocalAuthGuard)
@Post('login')
login(@Req() req: any) {
  return this.authService.login(req.user);
}
@Post('refresh')
refreshAccessToken(
  @Body() refreshTokenDto: RefreshTokenDto,
) {
  return this.authService.refreshAccessToken(refreshTokenDto);
}
}
