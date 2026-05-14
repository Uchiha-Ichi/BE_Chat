import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';
import { ChatCompletionMessageParam } from 'openai/resources';
import { CreateOpenAIMessage } from 'src/modules/message/message.dto';

@Injectable()
export class OpenAIService {
  constructor(private readonly openAI: OpenAI) {}

  async createMessage(data: CreateOpenAIMessage[]) {
    return this.openAI.chat.completions.create({
      messages: data as ChatCompletionMessageParam[],
      model: 'gpt-3.5-turbo',
    });
  }
}
 