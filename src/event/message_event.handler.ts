import { Inject, Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { MessageService } from 'src/modules/message/message.service';
import { InternalEventName } from './event.enum';
import { Socket } from 'socket.io';
import { CreateMessageDto } from 'src/modules/message/message.dto';
import { AppGateway } from 'src/gateway/gateway.service';
import { SendEventName } from 'src/gateway/gateway.enum';
import { OpenAIService } from 'src/openai/openai.service';
import { CurlService } from 'src/curl/curl.service';
import { get } from 'lodash';

@Injectable()
export class MessageEventHandler {
  constructor(
    @Inject(MessageService)
    private messageService: MessageService,
    @Inject(OpenAIService)
    private openAIService: OpenAIService,
    @Inject(CurlService)
    private curlService: CurlService,
    @Inject(AppGateway)
    private gateway: AppGateway,
  ) {}

  // @OnEvent(InternalEventName.CLIENT_JOIN)
  // async createHelloMessage(data: string, client: Socket) {
  //   const session_id = data.split('_')[0];
  //   const client_id = data.split('_')[1];
  //   const message = await this.messageService.create({
  //     content: 'Hello! How can I help you today?',
  //     sender_id: null,
  //     session_id,
  //   });

  //   this.gateway.server
  //     .to(client.id)
  //     .emit(SendEventName.MESSAGE_CREATED, { ...message });
  // }

  @OnEvent(InternalEventName.MESSAGE_CREATE)
  async createMessage(data: CreateMessageDto, client: Socket) {
    console.log('🚀 ~ MessageEventHandler ~ createMessage ~ data:', data);
    const message = await this.messageService.create(data);

    this.gateway.server
      .to(client.id)
      .emit(SendEventName.MESSAGE_CREATED, { ...message.dataValues });

    this.gateway.server.to(client.id).emit(SendEventName.IS_TYPING, {
      user_id: data.sender_id,
      is_typing: true,
    });

    // Generate a prompt to extract movie/show titles using OpenAI
    const prompt = `Extract the most relevant information from this message: "${data.content}".
            - First, extract the title of a movie or TV show (return the first match only).
            - If no title is found, extract the genre of a movie or TV show (return the first match only).

            Capitalize the first letter of each word in the result. If no matches are found for any of these categories, respond with "Not Found". Only return one word or phrase, based on the priority above.`;

    const openAIResponse = await this.openAIService.createMessage([
      {
        role: 'user',
        content: prompt,
      },
    ]);

    const extractedTitle = get(
      openAIResponse,
      'choices[0].message.content',
      '',
    ).trim();

    if (extractedTitle && extractedTitle.toLowerCase() !== 'not found') {
      try {
        // Call the Python backend service for recommendations
        const curlResponse = await this.curlService.get({
          url: `http://127.0.0.1:5000/recommend`,
          query: { title: extractedTitle },
        });
 
        const recommendations: [
          {
            cos_sim: number;
            description: string;
            description_filtered: string;
            Title: string;
          },
        ] = curlResponse.data.recommendations;
        console.log(
          '🚀 ~ MessageEventHandler ~ createMessage ~ recommendations:',
          recommendations,
        );

        const formattedRecommendations = recommendations
          .map((rec) => `${rec.Title}`)
          .join('\n');

        const botResponse = `Here are the recommendations based on "${extractedTitle}":\n${formattedRecommendations}`;

        // Send the bot's response back to the user
        const botMessage = await this.messageService.create({
          content: botResponse,
          session_id: data.session_id,
        });

        this.gateway.server.to(client.id).emit(SendEventName.IS_TYPING, {
          user_id: data.sender_id,
          is_typing: false,
        });

        this.gateway.server
          .to(client.id)
          .emit(SendEventName.MESSAGE_CREATED, { ...botMessage.dataValues });
      } catch (error) {
        const fallbackPrompt = `Generate a helpful and engaging response for the following user message: "${data.content}".`;

        const fallbackOpenAIResponse = await this.openAIService.createMessage([
          {
            role: 'user',
            content: fallbackPrompt,
          },
        ]);

        const fallbackMessage = get(
          fallbackOpenAIResponse,
          'choices[0].message.content',
          'Sorry, there was an error processing your request.',
        ).trim();

        const fallbackBotMessage = await this.messageService.create({
          content: fallbackMessage,
          session_id: data.session_id,
        });

        this.gateway.server.to(client.id).emit(SendEventName.IS_TYPING, {
          user_id: data.sender_id,
          is_typing: false,
        });

        this.gateway.server.to(client.id).emit(SendEventName.MESSAGE_CREATED, {
          ...fallbackBotMessage.dataValues,
        });
      }
    } else {
      const notFoundMessage = `No movie or show titles were found in your message.`;

      this.gateway.server.to(client.id).emit(SendEventName.IS_TYPING, {
        user_id: data.sender_id,
        is_typing: false,
      });
      const notFoundBotMessage = await this.messageService.create({
        content: notFoundMessage,
        session_id: data.session_id,
      });

      this.gateway.server.to(client.id).emit(SendEventName.MESSAGE_CREATED, {
        ...notFoundBotMessage.dataValues,
      });
    }
  }
}
