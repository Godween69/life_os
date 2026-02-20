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

import { UsersService } from '../users/users.service';
import { MailService } from '../mail/mail.service';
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
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly mailService: MailService,
  ) {}

  // ================= REGISTER =================
  async register(dto: RegisterDto): Promise<{ message: string }> {
    const { email, password, confirmPassword } = dto;

    if (password !== confirmPassword) {
      throw new BadRequestException('Пароли не совпадают');
    }

    const exists = await this.usersService.findByEmail(email);
    if (exists) {
      throw new BadRequestException(
        'Пользователь с таким email уже существует',
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const verificationToken = crypto.randomBytes(32).toString('hex');

    await this.usersService.createUser(email, passwordHash, verificationToken);
    await this.mailService.sendVerificationEmail(email, verificationToken);

    return {
      message:
        'Регистрация прошла успешно! Проверьте почту и подтвердите аккаунт.',
    };
  }

  // ================= LOGIN =================
  async login(dto: LoginDto): Promise<{ token: string }> {
    const { email, password } = dto;

    const user = await this.usersService.findByEmail(email);

    if (!user) {
      throw new UnauthorizedException('Неверный email или пароль');
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) {
      throw new UnauthorizedException('Неверный email или пароль');
    }

    if (!user.isVerified) {
      throw new UnauthorizedException(
        'Подтвердите email перед входом в аккаунт',
      );
    }

    return {
      token: this.generateJwt(user.id, user.email),
    };
  }

  // ================= GET ME =================
  getMe(req: Request): { id: string; email: string } {
    const request = req as RequestWithCookies;
    const token = request.cookies?.accessToken;

    if (!token) {
      throw new UnauthorizedException('Вы не авторизованы');
    }

    let payload: JwtPayload;

    try {
      payload = this.jwtService.verify<JwtPayload>(token);
    } catch {
      throw new UnauthorizedException('Сессия недействительна. Войдите снова');
    }

    return {
      id: payload.sub,
      email: payload.email,
    };
  }

  // ================= VERIFY EMAIL =================
  async verifyEmail(token: string): Promise<{ token: string }> {
    const user = await this.usersService.findByVerificationToken(token);

    if (!user) {
      throw new BadRequestException('Ссылка подтверждения недействительна');
    }

    await this.usersService.markAsVerified(user.id);

    return {
      token: this.generateJwt(user.id, user.email),
    };
  }

  // ================= FORGOT PASSWORD =================
  async forgotPassword(email: string): Promise<void> {
    const user = await this.usersService.findByEmail(email);

    // Намеренно не раскрываем, существует ли пользователь
    if (!user) return;

    const resetToken = crypto.randomBytes(32).toString('hex');
    const expires = new Date(Date.now() + 15 * 60 * 1000);

    await this.usersService.setResetToken(user.id, resetToken, expires);
    await this.mailService.sendResetEmail(user.email, resetToken);
  }

  // ================= RESET PASSWORD =================
  async resetPassword(
    token: string,
    newPassword: string,
  ): Promise<{ token: string; email: string }> {
    const user = await this.usersService.findByResetToken(token);

    if (!user) {
      throw new BadRequestException('Ссылка для сброса пароля недействительна');
    }

    if (!user.resetTokenExpires || user.resetTokenExpires < new Date()) {
      throw new BadRequestException(
        'Срок действия ссылки для сброса пароля истёк',
      );
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await this.usersService.updatePassword(user.id, hashedPassword);
    await this.usersService.clearResetToken(user.id);

    return {
      token: this.generateJwt(user.id, user.email),
      email: user.email,
    };
  }

  // ================= HELPERS =================
  private generateJwt(id: string, email: string): string {
    return this.jwtService.sign({
      sub: id,
      email,
    });
  }
}
