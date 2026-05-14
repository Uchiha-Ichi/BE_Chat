import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import {
  CreateChatSessionPayloadDto,
  GetChatSessionPayloadDto,
  UpdateChatSessionPayloadDto,
} from './chat_session.dto';
import { ChatSessionStatusEnum } from './chat_session.enum';
import { ChatSessionModel } from 'src/models';
import { MessageService } from '../message/message.service';

@Injectable()
export class ChatSessionService {
  constructor(
    @InjectModel(ChatSessionModel)
    private readonly chatSessionModel: typeof ChatSessionModel,
    @Inject(forwardRef(() => MessageService))
    private readonly messageService: MessageService,
  ) {}
 
  async create(
    payload: CreateChatSessionPayloadDto,
  ): Promise<ChatSessionModel> {
    const session = await this.chatSessionModel.create(payload);
    this.messageService.create({
      session_id: session.id,
      content: 'Hello ! How can I help you ?',
    });

    return session;
  }

  async getList(
    payload: GetChatSessionPayloadDto,
  ): Promise<ChatSessionModel[]> {
    const { sender_id, status, limit, offset } = payload;
    const where: any = {};

    if (sender_id) {
      where.sender_id = sender_id;
    }

    if (status) {
      where.status = status;
    }

  return this.chatSessionModel.findAll({
      where,
      limit,
      offset,
    });
  }

  async update(
    id: string,
    payload: UpdateChatSessionPayloadDto,
  ): Promise<void> {
    await this.chatSessionModel.update(payload, { where: { id } });
  }
th
  async getChatSessionById(id: string): Promise<ChatSessionModel> {
    return this.chatSessionModel.findOne({
      where: { id },
    });
  }

  async updateChatSessionStatus(
    id: string,
    status: ChatSessionStatusEnum,
  ): Promise<void> {
    await this.chatSessionModel.update({ status }, { where: { id } });
  }

  async delete(id: string): Promise<void> {
    await this.chatSessionModel.destroy({ where: { id } });
  }
}
