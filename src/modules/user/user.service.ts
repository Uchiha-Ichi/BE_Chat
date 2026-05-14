import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { UserModel } from 'src/models';
import { CreateUserDto, FilterUserPayloadDto, UpdateUserDto } from './user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(UserModel)
    private readonly userModel: typeof UserModel,
  ) {} 

  // Create a new user
  async createUser(createUserDto: CreateUserDto): Promise<UserModel> {
    const newUser = await this.userModel.create({
      ...createUserDto,
    });
    return newUser;
  }

  async findUserById(id: string): Promise<UserModel> {
    const user = await this.userModel.findByPk(id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found.`);
    }
    return user;
  }

  async findOne(params: FilterUserPayloadDto): Promise<UserModel> {
    return this.userModel.findOne({ where: { ...params } });
  }

  // Update a user by ID
  async updateUser(id: string, payload: UpdateUserDto): Promise<UserModel> {
    const [_, user] = await this.userModel.update(payload, {
      where: { id },
      returning: true,
    });
    return user[0];
  }

  // Soft delete a user by ID
  async deleteUser(id: string): Promise<void> {
    const user = await this.findUserById(id);
    await user.update({ deleted_at: new Date() });
  }

  async findMe(id: string): Promise<UserModel> {
    const user = await this.userModel.findOne({ where: { id } });
    if (!user) {
      throw new UnauthorizedException({
        errorCode: 400,
        message: 'User is not exist',
      });
    }
    return user;
  }
}
