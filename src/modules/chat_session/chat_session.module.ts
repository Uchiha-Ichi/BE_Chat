import { forwardRef, Module } from '@nestjs/common';
import { ChatSessionService } from './chat_session.service';
import { ChatSessionController } from './chat_session.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { ChatSessionModel } from 'src/models';
import { AuthModule } from '../auth/auth.module';
import { MessageModule } from '../message/message.module';

@Module({
  imports: [
    SequelizeModule.forFeature([ChatSessionModel]),
    forwardRef(() => MessageModule),
  ],
  providers: [ChatSessionService],
  controllers: [ChatSessionController],
  exports: [ChatSessionService],
})
export class ChatSessionModule {}
 