import { Table, Column, Model, ForeignKey, BelongsTo, DataType } from 'sequelize-typescript';
import User from '../users/user.model';
import { IBankDetailCreationAttributes } from './bank.type';

@Table({ tableName: 'bank_accounts', timestamps: true,underscored:true })
export class BankAccount extends Model<BankAccount,IBankDetailCreationAttributes> {

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER, allowNull: false })
  userId!: number;

  @Column({ type: DataType.STRING, allowNull: false })
  bankName!: string;

  @Column({ type: DataType.STRING, allowNull: false })
  accountNumber!: string;
  
  @Column({ type: DataType.STRING, allowNull: false })
  branchName!: string;

  @BelongsTo(() => User)
  user!: User;
}