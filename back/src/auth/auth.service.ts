import { Injectable } from '@nestjs/common';

import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';

@Injectable()
export class AuthService {
  login(dto: LoginDto) {
    console.log('LOGIN DTO:', dto);
    return { message: 'login ok' };
  }

  register(dto: RegisterDto) {
    console.log('REGISTER DTO:', dto);
    return { message: 'register ok' };
  }

  forgotPassword(dto: ForgotPasswordDto) {
    console.log('FORGOT DTO:', dto);
    return { message: 'reset link sent' };
  }
}
