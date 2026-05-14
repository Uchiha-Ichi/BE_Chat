import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query, 
  UseGuards,
} from '@nestjs/common';
import { MessageService } from './message.service';
import { CreateMessageDto, GetMessageDto } from './message.dto';
import { MessageModel } from 'src/models';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from 'src/common/guards/auth.guard';

@Controller('/v1/messages')
@ApiTags('Messages')
@ApiBearerAuth()
@UseGuards(AuthGuard)
export class MessageController {
  constructor(private readonly messageService: MessageService) {}

  @Get()
  async getMessagesBySessionId(@Query() query: GetMessageDto) {
    const total = await this.messageService.count(query);
    const data = await this.messageService.getList(query);
    return { data, total };
  }

  @Post()
  async create(@Body() payload: CreateMessageDto): Promise<MessageModel> {
    return this.messageService.create(payload);
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<MessageModel> {
    return this.messageService.findById(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateMessageDto: CreateMessageDto,
  ): Promise<[number, MessageModel[]]> {
    const { content } = updateMessageDto;
    return this.messageService.update(id, content);
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<void> {
    return this.messageService.delete(id);
  }
}
