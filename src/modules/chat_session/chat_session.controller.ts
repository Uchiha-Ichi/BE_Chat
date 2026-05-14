import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ChatSessionService } from './chat_session.service';
import {
  CreateChatSessionPayloadDto,
  GetChatSessionPayloadDto,
} from './chat_session.dto';
import { ChatSessionStatusEnum } from './chat_session.enum';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from 'src/common/guards/auth.guard';
 
@Controller('/v1/chat-sessions')
@ApiTags('Chat Sessions')
@UseGuards(AuthGuard)
@ApiBearerAuth()
export class ChatSessionController {
  constructor(private readonly chatSessionService: ChatSessionService) { }

  @Post()
  async create(@Body() payload: CreateChatSessionPayloadDto) {
    return this.chatSessionService.create(payload);
  }

  @Get()
  async getList(@Query() payload: GetChatSessionPayloadDto) {
    return this.chatSessionService.getList(payload);
  }

  @Get(':id')
  async getChatSessionById(@Param('id') id: string) {
    const data = await this.chatSessionService.getChatSessionById(id);
    console.log(" ~ ChatSessionController ~ getChatSessionById ~ data:", data)
    return data;
  }

  @Patch(':id/status')
  async updateChatSessionStatus(
    @Param('id') id: string,
    @Body('status') status: ChatSessionStatusEnum,
  ) {
    return this.chatSessionService.updateChatSessionStatus(id, status);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.chatSessionService.delete(id);
  }
}
