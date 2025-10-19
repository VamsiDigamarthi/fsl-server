import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class EmailService {
  constructor(private prisma: PrismaService) {}

  async create(email: string) {
    const existing = await this.prisma.email.findUnique({
      where: { email },
    });

    if (existing) {
      throw new HttpException('Email already subscribed', HttpStatus.CONFLICT);
    }

    return this.prisma.email.create({
      data: { email },
    });
  }

  async findAll() {
    return this.prisma.email.findMany();
  }
}
