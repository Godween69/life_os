import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { MailModule } from './mail/mail.module';
import { FeedbackModule } from './feedback/feedback.module';

@Module({
  imports: [
    // Глобальный доступ к .env
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Подключение PostgreSQL
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST'),
        port: parseInt(config.get<string>('DB_PORT') || '5432', 10),
        username: config.get<string>('DB_USER'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_NAME'),
        autoLoadEntities: true,
        synchronize: true, // ТОЛЬКО для dev
      }),
    }),

    UsersModule,
    AuthModule,
    MailModule,
    FeedbackModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
