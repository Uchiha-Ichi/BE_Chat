export enum SubscribedEventName {
  MESSAGE_CREATE = 'message.create',
  MESSAGE_BOT_CREATE = 'message.bot.create',
  CLIENT_JOIN = 'client.join',
  CONVERSATION_JOIN = 'conversation.join',
}

export enum SendEventName {
  IS_TYPING = 'is_typing',
  MESSAGE_CREATED = 'message.created',
  CONVERSATION_UPDATE_NAME = 'conversation.update.name',
}
 