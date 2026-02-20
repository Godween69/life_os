import {
  Controller,
  Post,
  Body,
  Req,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import { FeedbackService } from './feedback.service';
import { CreateFeedbackDto } from './dto/create-feedback.dto';
import { JwtService } from '@nestjs/jwt';

interface JwtPayload {
  sub: string;
  email: string;
}

interface RequestWithCookies extends Request {
  cookies: {
    accessToken?: string;
  };
}

@Controller('feedback')
export class FeedbackController {
  constructor(
    private readonly feedbackService: FeedbackService,
    private readonly jwtService: JwtService,
  ) {}

  @Post()
  async create(@Body() dto: CreateFeedbackDto, @Req() req: Request) {
    const request = req as RequestWithCookies;
    const token = request.cookies?.accessToken;

    if (!token) {
      throw new UnauthorizedException('Not authenticated');
    }

    let payload: JwtPayload;

    try {
      payload = this.jwtService.verify<JwtPayload>(token);
    } catch {
      throw new UnauthorizedException('Invalid token');
    }

    return this.feedbackService.sendFeedback(
      payload.email,
      dto.subject,
      dto.message,
    );
  }
}
