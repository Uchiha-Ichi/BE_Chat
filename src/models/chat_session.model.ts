import {
  Column,
  CreatedAt,
  DataType,
  DeletedAt,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
  UpdatedAt,
} from 'sequelize-typescript';
import { UserModel } from './user.model';
import { ChatSessionStatusEnum } from 'src/modules/chat_session/chat_session.enum';

@Table({
  modelName: 'chat_sessions',
})
export class ChatSessionModel extends Model<ChatSessionModel> {
  @PrimaryKey
  @Column({ type: DataType.UUID, defaultValue: DataType.UUIDV4 })
  id: string;
  @Column({
    type: DataType.STRING,
    defaultValue: ChatSessionStatusEnum.OPEN,
  })
  status: ChatSessionStatusEnum;
 
  @Column({
    type: DataType.STRING,
  })
  name: string;

  @ForeignKey(() => UserModel)
  @Column({
    type: DataType.UUID,
  })
  sender_id: string;

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;

  @DeletedAt
  deleted_at?: Date;
}
