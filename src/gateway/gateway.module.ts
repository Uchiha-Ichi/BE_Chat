import { Module, forwardRef } from '@nestjs/common';
import { MessageModule } from 'src/modules/message/message.module';
import { AppGateway } from './gateway.service';

@Module({
  imports: [forwardRef(() => MessageModule)],
  providers: [AppGateway],
  exports: [AppGateway],
})
export class AppGatewayModule {}
 