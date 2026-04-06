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
// import {  NonAttribute } from "sequelize";
// import Attendence from "../attendence/attendence.model";
import User from "../users/user.model";
import {
  IAnnouncement,
  IAnnouncementCreationAttributes,
} from "./announcement.type";
import { CreationOptional } from "sequelize";

@Table({
  tableName: "announcement",
  timestamps: true,
  underscored: true,
  defaultScope: {
    attributes: {
      exclude: [""],
    },
  },
})
class Announcements extends Model<
  IAnnouncement,
  IAnnouncementCreationAttributes
> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id!: CreationOptional<number>;

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER, allowNull: false })
  approverId!: number;

  @AllowNull(false)
  @Column({
    type: DataType.DATEONLY,
    unique: true,
  })
  startDate: string;

  @AllowNull(false)
  @Column({
    type: DataType.DATEONLY,
    unique: true,
  })
  endDate: string;

  @Column(DataType.STRING)
  title: string;

  @Column(DataType.STRING)
  message: string;

  @BelongsTo(() => User)
  user!: User;
}

export default Announcements;
