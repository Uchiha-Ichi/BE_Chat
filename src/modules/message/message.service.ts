import { Injectable, Inject, forwardRef } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { ChatSessionModel, MessageModel } from 'src/models';
import { ChatSessionService } from '../chat_session/chat_session.service';
import { isArray } from 'lodash';
import { CreateMessageDto, GetMessageDto } from './message.dto';
import { AppGateway } from 'src/gateway/gateway.service';
import { SendEventName } from 'src/gateway/gateway.enum';

@Injectable()
export class MessageService {
  constructor(
    @InjectModel(MessageModel)
    private readonly messageModel: typeof MessageModel,
    @Inject(forwardRef(() => ChatSessionService))
    private readonly chatSessionService: ChatSessionService,
    @Inject(AppGateway)
    private readonly gateway: AppGateway,
  ) {} 

  async create(data: CreateMessageDto): Promise<MessageModel> {
    const { content, sender_id, session_id } = data;

    const message = await this.messageModel.create({
      content,
      sender_id,
      session_id,
    });
    const foundedMessage = await this.getMessagesBySessionSender(
      session_id,
      sender_id,
    );

    if (isArray(foundedMessage) && foundedMessage.length === 1) {
      this.chatSessionService.update(session_id, {
        name: content,
      });
      this.gateway.server
        .to(session_id)
        .emit(SendEventName.CONVERSATION_UPDATE_NAME, {
          session_id: session_id,
          name: content,
        });
    }

    return message;
  }

  async findById(id: string): Promise<MessageModel> {
    return this.messageModel.findByPk(id, {
      include: [{ model: ChatSessionModel }],
    });
  }

  async findAll(): Promise<MessageModel[]> {
    return this.messageModel.findAll({
      include: [{ model: ChatSessionModel }],
    });
  }

  async getMessagesBySessionSender(
    sessionId: string,
    sender_id: string,
  ): Promise<MessageModel[]> {
    if (!sender_id || !sessionId) {
      return null;
    }
    return this.messageModel.findAll({
      where: { session_id: sessionId, sender_id },
      include: [{ model: ChatSessionModel }],
    });
  }

  async getMessagesBySessionId(sessionId: string): Promise<MessageModel[]> {
    return this.messageModel.findAll({
      where: { session_id: sessionId },
      include: [
        {
          model: ChatSessionModel,
        },
      ],
    });
  }

  async getList(query: GetMessageDto): Promise<MessageModel[]> {
    const { limit, offset, ...rest } = query;
    return this.messageModel.findAll({
      where: { ...rest },
      limit,
      offset,
      include: [{ model: ChatSessionModel }],
    });
  }

  async count(query: GetMessageDto): Promise<number> {
    const { limit, offset, ...rest } = query;
    return this.messageModel.count({
      where: { ...rest },
    });
  }

  async update(id: string, content: string): Promise<[number, MessageModel[]]> {
    return this.messageModel.update(
      { content },
      {
        where: { id },
        returning: true,
      },
    );
  }

  async delete(id: string): Promise<void> {
    const message = await this.findById(id);
    if (message) {
      await message.destroy();
    }
  }
}
