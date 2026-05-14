import {
  Injectable,
  ConflictException,
  UnauthorizedException,
  Inject,
  forwardRef,
  InternalServerErrorException,
} from '@nestjs/common';
import { UserService } from '../user/user.service';
import { SignInDto, SignUpDto } from './auth.dto';
import {
  getJwtPayload,
  generateJwtToken,
  verifyJwtToken,
} from 'src/helper/jwt.helper';
import { hashingPassword, comparePassword } from 'src/helper/password.helpter';
import { ChatSessionService } from '../chat_session/chat_session.service';
import { ChatSessionStatusEnum } from '../chat_session/chat_session.enum';
import { EmailService } from '../email/email.service';
 
@Injectable()
export class AuthService {
  constructor(
    @Inject(UserService)
    private readonly userService: UserService,
    @Inject(forwardRef(() => ChatSessionService))
    private readonly chatSessionService: ChatSessionService,
    @Inject(EmailService)
    private emailService: EmailService,
  ) {}

  // SignUp method to create a new user
  async signUp(signUpDto: SignUpDto) {
    const { email, password, name } = signUpDto;

    // Check if user already exists
    const existingUser = await this.userService.findOne({ email });
    if (existingUser) {
      throw new ConflictException('User already exists with this email');
    }

    // Hash the password using the hashingPassword helper function
    const hashedPassword = await hashingPassword(password);

    // Create new user
    const newUser = await this.userService.createUser({
      email,
      name,
      password: hashedPassword,
    });
    const chatSession = await this.chatSessionService.create({
      sender_id: newUser.id,
      status: ChatSessionStatusEnum.OPEN,
      name: 'New chat',
    });

    if (!chatSession) {
      throw new InternalServerErrorException('Internal error');
    }
    console.log('🚀 ~ AuthService ~ signUp ~ newUser:', newUser);

    // Generate JWT token for the new user
    const tokenPayload = getJwtPayload({
      id: newUser.id,
      email: newUser.email,
      name,
    });

    const token = generateJwtToken(tokenPayload);

    return {
      message: 'User created successfully!',
      token,
      user: newUser,
    };
  }

  // SignIn method to authenticate the user
  async signIn(signInDto: SignInDto) {
    const { email, password } = signInDto;

    // Find user by email
    const user = await this.userService.findOne({ email });
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    // Compare provided password with stored hashed password using comparePassword helper function
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Incorrect password');
    }

    // Generate JWT token for the user
    const tokenPayload = getJwtPayload({
      id: user.id,
      email: user.email,
      name: user.name,
    });

    const token = generateJwtToken(tokenPayload);

    return {
      message: 'Sign in successful!',
      token,
      user,
    };
  }

  // Change the user's password
  async changePassword(
    userId: string,
    oldPassword: string,
    newPassword: string,
  ) {
    // Find user by ID
    const user = await this.userService.findUserById(userId);

    // Compare old password with stored password using comparePassword helper function
    const isOldPasswordValid = await comparePassword(
      oldPassword,
      user.password,
    );
    if (!isOldPasswordValid) {
      throw new UnauthorizedException('Old password is incorrect');
    }

    // Hash the new password using hashingPassword helper function
    const hashedNewPassword = await hashingPassword(newPassword);

    // Update user's password in the database
    user.password = hashedNewPassword;
    user.updated_at = new Date();
    await user.save();

    return {
      message: 'Password changed successfully',
    };
  }
  // AuthService: Forgot Password Implementation
  async forgotPassword(email: string) {
    try {
      const user = await this.userService.findOne({ email });

      if (!user) {
        throw new UnauthorizedException('User not found');
      }

      // Generate reset token (JWT or UUID)
      const resetToken = generateJwtToken({ id: user.id, email: user.email });

      // Send the reset token to the user's email
      this.emailService.sendTextEmail({
        to: user.email,
        subject: 'Password Reset Request',
        text: `Hello ${user.name},

    We received a request to reset your password. Please use the following token to reset your password:

    ${resetToken}

    If you did not request a password reset, please ignore this email or contact support.

    Best regards,
    Nam Tran`,
      });

      return {
        message: 'Password reset token sent to your email',
      };
    } catch (error) {
      throw new InternalServerErrorException('Internal error');
    }
  }

  // AuthService: Reset Password Implementation
  async resetPassword(resetToken: string, newPassword: string) {
    let decodedToken;
    try {
      decodedToken = verifyJwtToken(resetToken);
    } catch (error) {
      throw new UnauthorizedException('Invalid or expired reset token');
    }
    if (!decodedToken) {
      throw new UnauthorizedException('Invalid or expired reset token');
    }
    const user = await this.userService.findUserById(decodedToken[1].id);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    const hashedPassword = await hashingPassword(newPassword);

    user.password = hashedPassword;
    user.updated_at = new Date();
    await this.userService.updateUser(user.id, {
      password: hashedPassword,
    });

    return {
      message: 'Password reset successfully',
    };
  }
}
