import { Module } from '@nestjs/common';
import { AppGatewayModule } from 'src/gateway/gateway.module';
import { MessageModule } from 'src/modules/message/message.module';
import { OpenAIModule } from 'src/openai/openai.module';
import { MessageEventHandler } from './message_event.handler';
import { CurlModule } from 'src/curl/curl.module';

@Module({
  imports: [AppGatewayModule, MessageModule, OpenAIModule, CurlModule],
  providers: [MessageEventHandler],
})
export class EventModule {}
 