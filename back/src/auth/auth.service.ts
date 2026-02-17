import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { Resend } from 'resend';

import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

interface JwtPayload {
  sub: string;
  email: string;
}

interface RequestWithCookies extends Request {
  cookies: {
    accessToken?: string;
  };
}

@Injectable()
export class AuthService {
  private readonly resend: Resend;

  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {
    const apiKey = this.configService.get<string>('RESEND_API_KEY');

    if (!apiKey) {
      throw new Error('RESEND_API_KEY is not defined');
    }

    this.resend = new Resend(apiKey);
  }

  // ================= REGISTER =================
  async register(dto: RegisterDto): Promise<{ message: string }> {
    const { email, password, confirmPassword } = dto;

    if (password !== confirmPassword) {
      throw new BadRequestException('Passwords do not match');
    }

    const exists = await this.usersService.findByEmail(email);
    if (exists) {
      throw new BadRequestException('User already exists');
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const verificationToken = crypto.randomBytes(32).toString('hex');

    await this.usersService.createUser(email, passwordHash, verificationToken);
    await this.sendVerificationEmail(email, verificationToken);

    return {
      message:
        'Регистрация прошла успешно! Вам отправлено письмо с ссылкой для активации аккаунта - проверьте почту!',
    };
  }

  // ================= LOGIN =================
  async login(dto: LoginDto): Promise<{ token: string }> {
    const { email, password } = dto;

    const user = await this.usersService.findByEmail(email);

    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) throw new UnauthorizedException('Invalid credentials');

    if (!user.isVerified) {
      throw new UnauthorizedException('Email is not verified');
    }

    return {
      token: this.generateJwt(user.id, user.email),
    };
  }

  // ================= GET ME =================
  getMe(req: Request): { id: string; email: string } {
    const request = req as RequestWithCookies;
    const token = request.cookies?.accessToken;

    if (!token) throw new UnauthorizedException('Not authenticated');

    let payload: JwtPayload;

    try {
      payload = this.jwtService.verify<JwtPayload>(token);
    } catch {
      throw new UnauthorizedException('Invalid token');
    }

    return {
      id: payload.sub,
      email: payload.email,
    };
  }

  // ================= VERIFY EMAIL =================
  async verifyEmail(token: string): Promise<{ token: string }> {
    const user = await this.usersService.findByVerificationToken(token);

    if (!user) throw new BadRequestException('Invalid verification token');

    await this.usersService.markAsVerified(user.id);

    return {
      token: this.generateJwt(user.id, user.email),
    };
  }

  // ================= FORGOT PASSWORD =================
  async forgotPassword(email: string): Promise<void> {
    const user = await this.usersService.findByEmail(email);
    if (!user) return;

    const resetToken = crypto.randomBytes(32).toString('hex');
    const expires = new Date(Date.now() + 15 * 60 * 1000);

    await this.usersService.setResetToken(user.id, resetToken, expires);
    await this.sendResetEmail(user.email, resetToken);
  }

  // ================= RESET PASSWORD =================
  async resetPassword(
    token: string,
    newPassword: string,
  ): Promise<{ token: string; email: string }> {
    const user = await this.usersService.findByResetToken(token);

    if (!user) throw new BadRequestException('Invalid token');

    if (!user.resetTokenExpires || user.resetTokenExpires < new Date()) {
      throw new BadRequestException('Token expired');
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await this.usersService.updatePassword(user.id, hashedPassword);
    await this.usersService.clearResetToken(user.id);

    return {
      token: this.generateJwt(user.id, user.email),
      email: user.email, // ⭐ ВОТ ЭТО ВАЖНО
    };
  }

  // ================= HELPERS =================
  private generateJwt(id: string, email: string): string {
    return this.jwtService.sign({
      sub: id,
      email,
    });
  }

  private async sendVerificationEmail(email: string, token: string) {
    const appUrl = this.configService.get<string>('APP_URL');
    const fromEmail = this.configService.get<string>('EMAIL_FROM');

    if (!appUrl || !fromEmail) {
      throw new Error('APP_URL or EMAIL_FROM not configured');
    }

    const verifyUrl = `${appUrl}/auth/verify/${token}`;

    await this.resend.emails.send({
      from: fromEmail,
      to: email,
      subject: 'Confirm your email',
      html: `
        <h2>Подтвердите регистрацию</h2>
        <p>Нажмите на ссылку:</p>
        <a href="${verifyUrl}">${verifyUrl}</a>
      `,
    });
  }

  private async sendResetEmail(email: string, token: string) {
    const appUrl = this.configService.get<string>('APP_URL');
    const fromEmail = this.configService.get<string>('EMAIL_FROM');

    if (!appUrl || !fromEmail) {
      throw new Error('APP_URL or EMAIL_FROM not configured');
    }

    const resetUrl = `${appUrl}/auth/reset-password/${token}`;

    await this.resend.emails.send({
      from: fromEmail,
      to: email,
      subject: 'Reset your password',
      html: `
        <h2>Сброс пароля</h2>
        <p>Нажмите на ссылку:</p>
        <a href="${resetUrl}">${resetUrl}</a>
      `,
    });
  }
}
