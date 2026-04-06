import {
  AllowNull,
  AutoIncrement,
  Column,
  DataType,
  ForeignKey,
  HasOne,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";
import { CreationOptional, NonAttribute } from "sequelize";
import { ICalander, ICalanderCreationAttributes } from "./calander.type";
import Attendence from "../attendence/attendence.model";

@Table({
  tableName: "calander",
  timestamps: true,
  defaultScope: {
    attributes: {
      exclude: [""],
    },
  },
})
class Calander extends Model<ICalander, ICalanderCreationAttributes> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.DATE)
  date_id: CreationOptional<Date>;

  @Column(DataType.INTEGER)
  year: Number;

  @Column(DataType.INTEGER)
  month: Number;

  @Column(DataType.INTEGER)
  day: Number;

  @Column(DataType.INTEGER)
  is_weekend: boolean;

  @Column(DataType.INTEGER)
  is_holiday: boolean;

  @HasOne(() => Attendence, {
    foreignKey: "attendence_date",
  })
  declare attendence_date?: NonAttribute<Attendence>;
}

export default Calander;
