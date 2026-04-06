import {
  AllowNull,
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  HasMany,
  HasOne,
  Model,
  Table,
} from "sequelize-typescript";
// import {  NonAttribute } from "sequelize";
// import Attendence from "../attendence/attendence.model";
import User from "../users/user.model";
import {
  ELeaveStatus,
  ILeaveDetail,
  ILeaveDetailCreationAttributes,
} from "./leave.type";
import Attendence from "../attendence/attendence.model";
import { NonAttribute } from "sequelize";
import EventType from "../event-type/event-type.model";

@Table({
  tableName: "leave_details",
  timestamps: true,
  underscored: true,
  defaultScope: {
    attributes: {
      exclude: [""],
    },
  },
})
class LeaveDetails extends Model<ILeaveDetail, ILeaveDetailCreationAttributes> {
  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER, allowNull: false })
  userId!: number;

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
  leaveReason: string;

  @AllowNull(false)
  @Column(DataType.ENUM(...Object.values(ELeaveStatus)))
  leaveStatus: ELeaveStatus;

  @BelongsTo(() => User)
  user!: User;

  @HasMany(() => Attendence)
  attendences?: NonAttribute<Attendence>;
}

export default LeaveDetails;
