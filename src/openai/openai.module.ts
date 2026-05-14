import { Module } from '@nestjs/common';
import { OpenAIService } from './openai.service';
import OpenAI from 'openai';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { OpenAIController } from './openai.controller';

@Module({
  imports: [ConfigModule],
  controllers: [OpenAIController],
  providers: [
    OpenAIService,
    {
      provide: OpenAI,
      useFactory: (configService: ConfigService) =>
        new OpenAI({
          apiKey: configService.getOrThrow('OPENAI_API_KEY'),
        }),
      inject: [ConfigService],
    },
  ],
  exports: [OpenAIService],
}) 
export class OpenAIModule {}
