import { Body, Controller, Param, Post } from '@nestjs/common';
import { SignInDto, SignUpDto } from './auth.dto';
import { AuthService } from './auth.service';

@Controller('/v1/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // POST /auth/signup
  @Post('sign-up')
  async signUp(@Body() signUpDto: SignUpDto) {
    return this.authService.signUp(signUpDto);
  }
 
  // POST /auth/signin
  @Post('sign-in')
  async signIn(@Body() signInDto: SignInDto) {
    return this.authService.signIn(signInDto);
  }

  // POST /auth/change-password/:userId
  @Post('change-password/:userId')
  async changePassword(
    @Param('userId') userId: string,
    @Body() changePasswordDto: { oldPassword: string; newPassword: string },
  ) {
    const { oldPassword, newPassword } = changePasswordDto;
    return this.authService.changePassword(userId, oldPassword, newPassword);
  }

  @Post('forgot-password')
  async forgotPassword(@Body() forgotPasswordDto: { email: string }) {
    return this.authService.forgotPassword(forgotPasswordDto.email);
  }

  @Post('reset-password')
  async resetPassword(
    @Body() resetPasswordDto: { password: string; token: string },
  ) {
    return this.authService.resetPassword(
      resetPasswordDto.token,
      resetPasswordDto.password,
    );
  }
}
