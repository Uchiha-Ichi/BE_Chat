import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  NotFoundException,
  Res,
  Req,
  UseGuards, 
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto, FilterUserPayloadDto, UpdateUserDto } from './user.dto';
import { UserModel } from 'src/models';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import * as express from 'express';
import { AuthGuard } from 'src/common/guards/auth.guard';

@Controller('/v1/users')
@ApiBearerAuth()
@UseGuards(AuthGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Get('me')
  @ApiOperation({ summary: 'Get user by id' })
  async getUserInfo(@Req() request: express.Request) {
    const userId = request.user.id;
    const user = await this.userService.findMe(userId);
    return user;
  }

  // Create a new user
  @Post()
  async createUser(@Body() createUserDto: CreateUserDto): Promise<UserModel> {
    return this.userService.createUser(createUserDto);
  }

  // Get a user by ID
  @Get(':id')
  async getUserById(@Param('id') id: string): Promise<UserModel> {
    const user = await this.userService.findUserById(id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found.`);
    }
    return user;
  }

  // Find a user based on query parameters
  @Get()
  async findUser(
    @Query() filter: FilterUserPayloadDto,
  ): Promise<UserModel | null> {
    return this.userService.findOne(filter);
  }

  // Update a user by ID
  @Patch(':id')
  async updateUser(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
  ): Promise<UserModel> {
    return this.userService.updateUser(id, updateUserDto);
  }

  // Soft delete a user by ID
  @Delete(':id')
  async deleteUser(@Param('id') id: string): Promise<void> {
    await this.userService.deleteUser(id);
  }
}
