// src/app.module.ts
import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ConfigModule } from '@nestjs/config';
import { ChatSessionModule } from './modules/chat_session/chat_session.module';
import { MessageModule } from './modules/message/message.module';
import { OpenAIModule } from './openai/openai.module';
import { EventModule } from './event/event.module';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { UserModule } from './modules/user/user.module';
import { AuthModule } from './modules/auth/auth.module';
import { CurlModule } from './curl/curl.module';
import { DatabaseModule } from './modules/database/database.module';
import { EmailModule } from './modules/email/email.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  controllers: [AppController],
  providers: [AppService],
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    EventEmitterModule.forRoot({
      global: true,
      maxListeners: 50,
      verboseMemoryLeak: true,
    }), 
    ChatSessionModule,
    OpenAIModule,
    AuthModule,
    CurlModule,
    MessageModule,
    UserModule,
    EventModule,
    EmailModule,
  ],
})
export class AppModule {}
