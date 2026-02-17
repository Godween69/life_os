import { Controller, Post, Body, Res, Get, Req, Param } from '@nestjs/common';
import type { Response, Request, CookieOptions } from 'express';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  // =========================
  // REGISTER
  // =========================
  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  // =========================
  // LOGIN
  // =========================
  @Post('login')
  async login(
    @Body() dto: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { token } = await this.authService.login(dto);

    this.setAuthCookie(res, token, dto.remember);

    return { message: 'Login successful' };
  }

  // =========================
  // GET CURRENT USER
  // =========================
  @Get('me')
  getMe(@Req() req: Request) {
    return this.authService.getMe(req);
  }

  // =========================
  // VERIFY EMAIL + AUTO LOGIN
  // =========================
  @Get('verify/:token')
  async verifyEmail(@Param('token') token: string, @Res() res: Response) {
    const { token: jwt } = await this.authService.verifyEmail(token);

    this.setAuthCookie(res, jwt, true);

    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

    return res.redirect(frontendUrl);
  }

  // =========================
  // FORGOT PASSWORD
  // =========================
  @Post('forgot-password')
  async forgotPassword(@Body('email') email: string) {
    await this.authService.forgotPassword(email);
    return {
      message: 'Ссылка для сброса пароля отправлена на ваш почтовый ящик',
    };
  }

  // =========================
  // REDIRECT FROM EMAIL LINK
  // =========================
  @Get('reset-password/:token')
  redirectReset(@Param('token') token: string, @Res() res: Response) {
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

    return res.redirect(`${frontendUrl}/reset-password?token=${token}`);
  }

  // =========================
  // RESET PASSWORD (form submit)
  // =========================
  @Post('reset-password')
  async resetPassword(
    @Body('token') token: string,
    @Body('newPassword') newPassword: string,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { token: jwt, email } = await this.authService.resetPassword(
      token,
      newPassword,
    );

    this.setAuthCookie(res, jwt, true);

    return {
      message: 'Password successfully reset',
      email, // ⭐ теперь фронт знает email
    };
  }

  // =========================
  // LOGOUT
  // =========================
  @Post('logout')
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('accessToken');
    return { message: 'Logged out' };
  }

  // =========================
  // COOKIE HELPER
  // =========================
  private setAuthCookie(res: Response, token: string, remember = false) {
    const cookieOptions: CookieOptions = {
      httpOnly: true,
      secure: false, // ⚠️ production → true + https
      sameSite: 'lax',
    };

    if (remember) {
      cookieOptions.maxAge = 7 * 24 * 60 * 60 * 1000;
    }

    res.cookie('accessToken', token, cookieOptions);
  }
}
