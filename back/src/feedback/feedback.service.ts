import { Injectable } from '@nestjs/common';
import { MailService } from '../mail/mail.service';

@Injectable()
export class FeedbackService {
  constructor(private readonly mailService: MailService) {}

  async sendFeedback(userEmail: string, subject: string, message: string) {
    await this.mailService.sendFeedbackEmail(userEmail, subject, message);

    return { message: 'Сообщение успешно отправлено' };
  }
}
