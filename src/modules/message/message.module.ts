import { forwardRef, Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { MessageModel } from 'src/models';
import { MessageController } from './message.controller';
import { MessageService } from './message.service';
import { ChatSessionModule } from '../chat_session/chat_session.module';
import { AppGatewayModule } from 'src/gateway/gateway.module';

@Module({
  imports: [
    SequelizeModule.forFeature([MessageModel]),
    forwardRef(() => ChatSessionModule),
    AppGatewayModule
  ],
  providers: [MessageService],
  exports: [MessageService], 
  controllers: [MessageController],
})
export class MessageModule {}
