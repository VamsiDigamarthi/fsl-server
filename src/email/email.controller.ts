import { Body, Controller, Get, Post } from '@nestjs/common';
import { EmailService } from './email.service';

@Controller('email')
export class EmailController {
  constructor(private readonly emailService: EmailService) {}

  @Post('subscribe')
  async subscribe(@Body('email') email: string) {
    return this.emailService.create(email);
  }

  @Get()
  async getAll() {
    return this.emailService.findAll();
  }
}
