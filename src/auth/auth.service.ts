
import {
  Injectable,
  ConflictException,
  UnauthorizedException,
} from '@nestjs/common';

import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

import { PrismaService } from '../prisma/prisma.service.js';
import { SignupDto } from './dto/signup.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { RefreshTokenDto } from './dto/refresh-token.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  // Hash Password
  async hashPassword(password: string) {
    return await bcrypt.hash(password, 12);
  }

  // Compare Password
  async comparePassword(
    enteredPassword: string,
    storedHash: string,
  ) {
    return await bcrypt.compare(
      enteredPassword,
      storedHash,
    );
  }

  // Signup API
  async signup(signupDto: SignupDto) {
    const existingUser = await this.prisma.user.findUnique({
      where: {
        email: signupDto.email,
      },
    });

    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    const hashedPassword = await this.hashPassword(
      signupDto.password,
    );

    const newUser = await this.prisma.user.create({
      data: {
        name: signupDto.name,
        email: signupDto.email,
        password: hashedPassword,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    return {
      message: 'User registered successfully',
      user: newUser,
    };
  }

  // Login API
  async login(user: any) {

  // Step 1: Generate Access Token
  const accessToken = await this.jwtService.signAsync(
    {
      sub: user.id,
      email: user.email,
      role: user.role,
    },
    {
      secret: process.env.JWT_SECRET,
      expiresIn: '15m',
    },
  );

  // Step 2: Generate Refresh Token
  const refreshToken = await this.jwtService.signAsync(
    {
      sub: user.id,
    },
    {
      secret: process.env.JWT_REFRESH_SECRET,
      expiresIn: '7d',
    },
  );

  // Step 3: Hash Refresh Token
  const hashedRefreshToken = await bcrypt.hash(refreshToken, 12);

  // Step 4: Store Refresh Token in Database
  await this.prisma.user.update({
    where: {
      id: user.id,
    },
    data: {
      refreshToken: hashedRefreshToken,
    },
  });

  // Step 5: Return Response
  return {
    message: 'Login successful',
    access_token: accessToken,
    refresh_token: refreshToken,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
}
  async refreshAccessToken(refreshTokenDto: RefreshTokenDto) {
  const refreshToken = refreshTokenDto.refreshToken;

  try {
    // Step 1: Verify Refresh Token
    const payload = await this.jwtService.verifyAsync(
      refreshToken,
      {
        secret: process.env.JWT_REFRESH_SECRET,
      },
    );

    // Step 2: Find User
    const user = await this.prisma.user.findUnique({
      where: {
        id: payload.sub,
      },
    });

    if (!user || !user.refreshToken) {
      throw new UnauthorizedException('Invalid Refresh Token');
    }

    // Step 3: Compare Refresh Token with stored hash
    const isRefreshTokenValid = await bcrypt.compare(
      refreshToken,
      user.refreshToken,
    );

    if (!isRefreshTokenValid) {
      throw new UnauthorizedException('Invalid Refresh Token');
    }

    // Step 4: Generate New Access Token
    const newAccessToken = await this.jwtService.signAsync(
      {
        sub: user.id,
        email: user.email,
        role: user.role,
      },
      {
        secret: process.env.JWT_SECRET,
        expiresIn: '15m',
      },
    );

    return {
      message: 'New Access Token generated successfully',
      access_token: newAccessToken,
    };
  } catch {
    throw new UnauthorizedException('Invalid or expired Refresh Token');
  }
}
async validateUser(email: string, password: string) {
  // Step 1: Find user by email
  const user = await this.prisma.user.findUnique({
    where: {
      email: email,
    },
  });

  // Step 2: Check user exists
  if (!user) {
    return null;
  }

  // Step 3: Compare password
  const isPasswordValid = await this.comparePassword(
    password,
    user.password,
  );

  // Step 4: Check password
  if (!isPasswordValid) {
    return null;
  }

  // Step 5: Return user without password
  const { password: hashedPassword, refreshToken, ...result } = user;

  return result;
}
async logout(userId: string) {
  await this.prisma.user.update({
    where: {
      id: userId,
    },
    data: {
      refreshToken: null,
    },
  });

  return {
    message: 'Logout successful',
  };
}
}
