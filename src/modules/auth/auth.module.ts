import { forwardRef, Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UserModule } from '../user/user.module';
import { ChatSessionModule } from '../chat_session/chat_session.module';
import { EmailModule } from '../email/email.module';

@Module({
  imports: [UserModule, ChatSessionModule, EmailModule],
  providers: [AuthService],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}
 