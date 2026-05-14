import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { MessageService } from 'src/modules/message/message.service';
import { Inject } from '@nestjs/common';
import { SubscribedEventName } from './gateway.enum';
import { CreateMessageDto } from 'src/modules/message/message.dto';
import { InternalEventName } from 'src/event/event.enum';
 
@WebSocketGateway({
  transports: ['websocket'],
  cors: false,
})
export class AppGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server: Server;
  constructor(private eventEmitter: EventEmitter2) {}

  handleConnection(client: any, ...args: any[]) {
    console.info('client connected', client.id);
    client.join(client.id);
    this.eventEmitter.emit(InternalEventName.CLIENT_JOIN, client);
  }

  handleDisconnect(client: any) {
    console.info('client disconnected', client.id);
    client.leave(client.id);
  }

  // @SubscribeMessage(SubscribedEventName.CLIENT_JOIN)
  // async createHelloMessage(
  //   @MessageBody() data: string,
  //   @ConnectedSocket() client: Socket,
  // ) {
  //   console.log('🚀 ~ AppGateway ~ data:', data);
  //   this.eventEmitter.emit(InternalEventName.CLIENT_JOIN, data, client);
  // }

  @SubscribeMessage(SubscribedEventName.CONVERSATION_JOIN)
  async joinConversation(
    @MessageBody() conversation_id: string,
    @ConnectedSocket() client: Socket,
  ) {
    await client.join(conversation_id);
  }

  @SubscribeMessage(SubscribedEventName.MESSAGE_CREATE)
  async createMessage(
    @MessageBody() data: CreateMessageDto,
    @ConnectedSocket() client: Socket,
  ) {
    this.eventEmitter.emit(InternalEventName.MESSAGE_CREATE, data, client);
  }
}
