import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor(private readonly config: ConfigService) {
    const host = config.getOrThrow<string>('DB_HOST');
    const port = config.getOrThrow<number>('DB_PORT');
    const user = config.getOrThrow<string>('DB_USER');
    const password = config.getOrThrow<string>('DB_PASSWORD');
    const dbName = config.getOrThrow<string>('DB_NAME');

    process.env.DATABASE_URL = `postgresql://${user}:${password}@${host}:${port}/${dbName}?schema=public`;

    super();
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
