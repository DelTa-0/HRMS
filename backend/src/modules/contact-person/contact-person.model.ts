import { Table, Column, Model, ForeignKey, BelongsTo, DataType } from 'sequelize-typescript';
import User from '../users/user.model'
import { IContactPersonCreationAttributes } from './contact-person.type';

@Table({ tableName: 'contact_persons', timestamps: true,underscored:true })
export class ContactPerson extends Model<ContactPerson,IContactPersonCreationAttributes> {

  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER, allowNull: false })
  userId!: number;

  @Column({ type: DataType.STRING, allowNull: true })
  contactName!: string;

  @Column({ type: DataType.STRING, allowNull: true })
  contactRelation!: string;

  @Column({ type: DataType.STRING, allowNull: true })
  contactPhoneNumber!: string;

  @Column({ type: DataType.STRING, allowNull: true })
  additionalContactName!: string;

  @Column({ type: DataType.STRING, allowNull: true })
  additionalContactRelation!: string;

  @Column({ type: DataType.STRING, allowNull: true })
  additionalContactPhoneNumber!: string;

  @BelongsTo(() => User)
  user!: User;
}
