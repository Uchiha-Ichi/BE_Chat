import { Body, Controller, Inject, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { OpenAIService } from './openai.service';
import { CreateOpenAIMessage } from 'src/modules/message/message.dto';

@Controller('openai')
@ApiTags('OpenAI')
export class OpenAIController {
  constructor(@Inject(OpenAIService) private openAIService: OpenAIService) {}

  @Post()
  async createMessage(@Body() payload: CreateOpenAIMessage[]): Promise<any> {
    return this.openAIService.createMessage(payload);
  }
}
 