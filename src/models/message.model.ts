import {
  Table,
  PrimaryKey,
  Column,
  DataType,
  ForeignKey,
  CreatedAt,
  UpdatedAt,
  DeletedAt,
  Model,
  BelongsTo,
} from 'sequelize-typescript';
import { ChatSessionModel } from './chat_session.model';
 
@Table({
  modelName: 'messages',
})
export class MessageModel extends Model<MessageModel> {
  @PrimaryKey
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
  })
  id: string;
  @Column({
    type: DataType.TEXT,
  })
  content: string;

  @Column({
    type: DataType.UUID,
  })
  sender_id: string;

  @Column({
    type: DataType.UUID,
  })
  @ForeignKey(() => ChatSessionModel)
  session_id: string;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;

  @DeletedAt
  deleted_at: Date;

  @BelongsTo(() => ChatSessionModel, 'session_id')
  chat_session: ChatSessionModel;
}
