import {
  AllowNull,
  AutoIncrement,
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  HasMany,
  HasOne,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";
import User from "../users/user.model";
import { CreationOptional } from "sequelize";
import { IChatUser, IChatUserCreationAttributes } from "./chat.type";

@Table({
  tableName: "chat_users",
  timestamps: true,
  underscored: true,
  defaultScope: {
    attributes: {
      exclude: [""],
    },
  },
})
class ChatUser extends Model<IChatUser, IChatUserCreationAttributes> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id!: CreationOptional<number>;

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER, allowNull: false })
  hrmsUserId!: number;

  @AllowNull(false)
  @Column(DataType.STRING)
  tinodeUid: string;

  @BelongsTo(() => User)
  user!: User;
}

export default ChatUser;
