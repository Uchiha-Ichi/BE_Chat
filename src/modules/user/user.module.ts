import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { UserModel } from 'src/models';
import { UserService } from './user.service';
import { UserController } from './user.controller';

@Module({
  imports: [SequelizeModule.forFeature([UserModel])], // Import Sequelize module with the UserModel
  controllers: [UserController], // Define the UserController
  providers: [UserService], // Provide the UserService
  exports: [UserService], // Export UserService if other modules need it
})
export class UserModule {}
 