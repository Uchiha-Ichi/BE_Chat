import { ApiPropertyOptional, OmitType, PartialType } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDateString,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';
import { PaginationFilter } from 'src/common/paginations';

export class MessageEntity {
  @IsUUID()
  id: string; 

  @IsUUID()
  sender_id: string;

  @IsString()
  content: string;

  @IsDateString()
  created_at: Date;

  @IsDateString()
  updated_at: Date;

  @IsDateString()
  deleted_at: Date;

  @IsUUID()
  session_id: string;

  @IsBoolean()
  is_bot_reply: boolean;
}

export class CreateMessageDto extends PartialType(
  OmitType(MessageEntity, ['id', 'created_at', 'updated_at', 'deleted_at']),
) {}

export class GetMessageDto extends PaginationFilter {
  @IsUUID()
  @IsOptional()
  @ApiPropertyOptional({
    default: 'sender_id',
  })
  sender_id?: string;

  @IsUUID()
  @IsOptional()
  @ApiPropertyOptional({
    default: 'session_id',
  })
  session_id?: string;
}

export class CreateOpenAIMessage {
  @IsString()
  content: string;

  @IsString()
  role: string;
}
