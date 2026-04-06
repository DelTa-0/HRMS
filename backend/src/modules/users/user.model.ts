import {
  AfterCreate,
  AllowNull,
  AutoIncrement,
  Column,
  DataType,
  ForeignKey,
  HasMany,
  HasOne,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";
import {
  EStatus,
  EUserRole,
  EWork,
  IUser,
  IUserCreationAttributes,
} from "./user.type";
import { CreationOptional, NonAttribute } from "sequelize";
import Attendence from "../attendence/attendence.model";
import { BankAccount } from "../back-account/bank.model";
import { ContactPerson } from "../contact-person/contact-person.model";
import LeaveDetails from "../leave/leave.model";

@Table({
  tableName: "users",
  timestamps: true,
  underscored: true,
  defaultScope: {
    attributes: {
      exclude: [""],
    },
  },
})
class User extends Model<IUser, IUserCreationAttributes> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  id: CreationOptional<number>;

  @Column({ type: DataType.STRING, unique: true })
  employeeId: CreationOptional<string>;

  @AllowNull(false)
  @Column(DataType.STRING)
  firstName: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  lastName: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  permanentAddress: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  temporaryAddress: string;

  @AllowNull(false)
  @Column(DataType.NUMBER)
  countryCode: number;

  @AllowNull(false)
  @Column({ type: DataType.STRING, unique: true })
  personalPhoneNumber: string;

  @AllowNull(true)
  @Column(DataType.DATE)
  enrollDate: Date;

  @AllowNull(false)
  @Column({ type: DataType.STRING, unique: true })
  personalEmail: string;

  @AllowNull(true)
  @Column({ type: DataType.STRING, unique: true })
  companyEmail: string;

  @AllowNull(false)
  @Column(DataType.DATEONLY)
  dateOfBirth: string;

  @AllowNull(false)
  @Column({ type: DataType.STRING, unique: true })
  citizenshipNumber: string;

  @AllowNull(true)
  @Column({ type: DataType.STRING, unique: true })
  nationalId: string;

  @AllowNull(false)
  @Column(DataType.ENUM(...Object.values(EWork)))
  workType: EWork;

  @AllowNull(true)
  @Column(DataType.STRING)
  citizenshipImage: string;

  @AllowNull(true)
  @Column(DataType.STRING)
  nationalIdImage: string;

  @AllowNull(true)
  @Column(DataType.STRING)
  transcriptImage: string;

  @AllowNull(true)
  @Column(DataType.DATEONLY)
  courseCompletionYear: string;

  @AllowNull(true)
  @Column(DataType.STRING)
  universityName: string;

  @AllowNull(true)
  @Column(DataType.STRING)
  collegeName: string;

  @AllowNull(true)
  @Column(DataType.STRING)
  courseName: string;

  @AllowNull(true)
  @Column(DataType.NUMBER)
  leaveBalance: number;

  @HasMany(() => BankAccount)
  bankAccounts: BankAccount[];

  @HasMany(() => ContactPerson)
  contactPersons: ContactPerson[];

  @HasMany(() => LeaveDetails)
  leaveDetails!: LeaveDetails[];

  @HasMany(() => Attendence, {
    foreignKey: "userId",
  })
  declare attendences: Attendence[];

  @AllowNull(false)
  @Column(DataType.STRING)
  password: string;

  @AllowNull(false)
  @Column(DataType.ENUM(...Object.values(EUserRole)))
  role: EUserRole;

  @AllowNull(false)
  @Column(DataType.ENUM(...Object.values(EStatus)))
  status: EStatus;

  @Column(DataType.BOOLEAN)
  verified: boolean;

  @Column(DataType.BOOLEAN)
  otpVerified: boolean;

  @AllowNull(true)
  @Column(DataType.STRING)
  verificationToken: string | null;

  @AfterCreate
  static async generateEmployeeId(instance: User, options: any): Promise<void> {
    const date = new Date();
    const year = date.getFullYear();
    const prefix = `KTK_${year}`;
    const paddedId = instance.id.toString().padStart(1, "0");

    const employeeID = `${prefix}-${paddedId}`;

    await instance.update(
      { employeeId: employeeID },
      {
        transaction: options.transaction,
        hooks: false,
      },
    );
  }
}

export default User;
