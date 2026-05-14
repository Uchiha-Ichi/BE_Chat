import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';
import { ChatSessionStatusEnum } from './chat_session.enum';
import { PaginationFilter } from 'src/common/paginations';
import { OmitType, PartialType } from '@nestjs/swagger';

export class ChatSessionDto {
  @IsUUID()
  id: string;

  @IsEnum(ChatSessionStatusEnum)
  status: ChatSessionStatusEnum;
 
  @IsUUID()
  sender_id: string;

  @IsString()
  name: string;

  @IsDateString()
  created_at: Date;

  @IsDateString()
  updated_at: Date;

  @IsDateString()
  deleted_at: Date;
}

export class GetChatSessionPayloadDto extends PaginationFilter {
  @IsUUID()
  @IsOptional()
  sender_id?: string;

  @IsEnum(ChatSessionStatusEnum)
  @IsOptional()
  status?: ChatSessionStatusEnum;
}

export class CreateChatSessionPayloadDto extends PartialType(
  OmitType(ChatSessionDto, [
    'id',
    'created_at',
    'updated_at',
    'deleted_at',
  ] as const),
) {}

export class UpdateChatSessionPayloadDto extends PartialType(
  OmitType(ChatSessionDto, [
    'id',
    'created_at',
    'updated_at',
    'deleted_at',
  ] as const),
) {}
