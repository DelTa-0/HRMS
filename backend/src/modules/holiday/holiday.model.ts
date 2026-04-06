import {
  AllowNull,
  AutoIncrement,
  Column,
  DataType,
  ForeignKey,
  BelongsTo,
  HasOne,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";
import { CreationOptional, NonAttribute } from "sequelize";
import Attendence from "../attendence/attendence.model";
import { IHoliday, IHolidayCreationAttributes } from "./holiday.type";
import EventType from "../event-type/event-type.model";

@Table({
  tableName: "holiday",
  timestamps: true,
  underscored: true,
  defaultScope: {
    attributes: {
      exclude: [""],
    },
  },
})
class Holiday extends Model<IHoliday, IHolidayCreationAttributes> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id: CreationOptional<number>;

  @AllowNull(false)
  @Column({
    type: DataType.DATEONLY,
    unique: true,
  })
  holidayDate: string;

  @Column(DataType.INTEGER)
  year: Number;

  @Column(DataType.INTEGER)
  month: Number;

  @Column(DataType.STRING)
  description: string;

  @Column(DataType.STRING)
  title: string;

  @Column(DataType.INTEGER)
  day: Number;

  @HasOne(() => Attendence, {
    foreignKey: "attendenceDate",
  })
  declare attendenceDate?: NonAttribute<Attendence>;

  @ForeignKey(() => EventType)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  eventTypeId: number;

  @BelongsTo(() => EventType, { as: "eventType" })
  eventType: EventType;
}

export default Holiday;
