import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Resend } from 'resend';

@Injectable()
export class MailService {
  private readonly resend: Resend;
  private readonly fromEmail: string;
  private readonly appUrl: string;
  private readonly feedbackEmail: string;

  constructor(private readonly configService: ConfigService) {
    const apiKey = this.configService.get<string>('RESEND_API_KEY');
    const fromEmail = this.configService.get<string>('EMAIL_FROM');
    const appUrl = this.configService.get<string>('APP_URL');
    const feedbackEmail = this.configService.get<string>('FEEDBACK_EMAIL');

    if (!apiKey) throw new Error('RESEND_API_KEY is not defined');
    if (!fromEmail) throw new Error('EMAIL_FROM is not defined');
    if (!appUrl) throw new Error('APP_URL is not defined');
    if (!feedbackEmail) throw new Error('FEEDBACK_EMAIL is not defined');

    this.resend = new Resend(apiKey);
    this.fromEmail = fromEmail;
    this.appUrl = appUrl;
    this.feedbackEmail = feedbackEmail;
  }

  async sendVerificationEmail(email: string, token: string) {
    const verifyUrl = `${this.appUrl}/auth/verify/${token}`;

    await this.resend.emails.send({
      from: this.fromEmail,
      to: email,
      subject: 'Confirm your email',
      html: `
        <h2>Подтвердите регистрацию</h2>
        <p>Нажмите на ссылку:</p>
        <a href="${verifyUrl}">${verifyUrl}</a>
      `,
    });
  }

  async sendResetEmail(email: string, token: string) {
    const resetUrl = `${this.appUrl}/auth/reset-password/${token}`;

    await this.resend.emails.send({
      from: this.fromEmail,
      to: email,
      subject: 'Reset your password',
      html: `
        <h2>Сброс пароля</h2>
        <p>Нажмите на ссылку:</p>
        <a href="${resetUrl}">${resetUrl}</a>
      `,
    });
  }

  async sendFeedbackEmail(
    fromUserEmail: string,
    subject: string,
    message: string,
  ) {
    await this.resend.emails.send({
      from: this.fromEmail,
      to: this.feedbackEmail, // ← теперь приходит тебе
      subject: `Feedback: ${subject}`,
      html: `
        <h2>Новое сообщение обратной связи</h2>
        <p><strong>От пользователя:</strong> ${fromUserEmail}</p>
        <p><strong>Тема:</strong> ${subject}</p>
        <hr />
        <p>${message}</p>
      `,
    });
  }
}
