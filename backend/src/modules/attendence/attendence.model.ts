import {
  AllowNull,
  AutoIncrement,
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";
import { CreationOptional, DateOnlyDataType } from "sequelize";
import {
  EAttendence,
  EPresent,
  IAttendence,
  IAttendenceCreationAttributes,
} from "./attendence.type";
import User from "../users/user.model";
import LeaveDetails from "../leave/leave.model";

@Table({
  tableName: "attendence",
  timestamps: true,
  underscored: true,
  indexes: [
    {
      unique: true,
      fields: ["user_id", "attendence_date"],
      name: "unique_user_attendence_per_day",
    },
  ],
})
class Attendence extends Model<IAttendence, IAttendenceCreationAttributes> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id!: CreationOptional<number>;

  @AllowNull(true)
  @Column(DataType.ENUM(...Object.values(EAttendence)))
  presence: EAttendence;

  @AllowNull(true)
  @Column(DataType.ENUM(...Object.values(EPresent)))
  presenceType: EPresent;

  @AllowNull(true)
  @Column(DataType.STRING)
  description: string;

  @AllowNull(false)
  @Column({
    type: DataType.DATEONLY,
  })
  attendenceDate: Date;

  @AllowNull(true)
  @Column(DataType.BOOLEAN)
  verified: boolean;

  @ForeignKey(() => User)
  @AllowNull(false)
  @Column({ type: DataType.INTEGER, field: "user_id" })
  declare userId: number;

  @ForeignKey(() => LeaveDetails)
  @AllowNull(true)
  @Column(DataType.INTEGER)
  leaveDetailId?: number;

  @BelongsTo(() => User)
  declare user: User;

  @BelongsTo(() => LeaveDetails)
  leaveDetail?: LeaveDetails;
}

export default Attendence;
