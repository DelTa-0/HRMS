import {
  AllowNull,
  AutoIncrement,
  Column,
  DataType,
  ForeignKey,
  HasOne,
  HasMany,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";
import { CreationOptional, NonAttribute } from "sequelize";
import { IEventType, IEventTypeCreationAttributes } from "./event-type.type";
import Holiday from "../holiday/holiday.model";

@Table({
  tableName: "event_type",
  timestamps: true,
  underscored: true,
  defaultScope: {
    attributes: {
      exclude: [""],
    },
  },
})
class EventType extends Model<IEventType, IEventTypeCreationAttributes> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id: CreationOptional<number>;

  @Column(DataType.STRING)
  name: string;

  @Column(DataType.STRING)
  color: string;

  @Column(DataType.BOOLEAN)
  canChange: boolean;

  @HasMany(() => Holiday, { as: "holidays" })
  holidays: Holiday[];
}

export default EventType;
