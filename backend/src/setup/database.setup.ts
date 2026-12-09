import { Sequelize } from "sequelize-typescript";
import User from "../modules/users/user.model";
import Attendence from "../modules/attendence/attendence.model";
import Calander from "../modules/calander/calander.model";
import Holiday from "../modules/holiday/holiday.model";
import { ContactPerson } from "../modules/contact-person/contact-person.model";
import { BankAccount } from "../modules/back-account/bank.model";
import LeaveDetails from "../modules/leave/leave.model";
import EventType from "../modules/event-type/event-type.model";
import Announcements from "../modules/announcement/announcement.model";
import ChatUser from "../modules/chat/chat.model";
import { DATABASE_CONFIG } from "../config/database.config";

const databaseSetup = new Sequelize({
  dialect: "postgres",
  host: DATABASE_CONFIG.HOST,
  port: DATABASE_CONFIG.PORT,
  username: DATABASE_CONFIG.USERNAME,
  password: DATABASE_CONFIG.PASSWORD,
  database: DATABASE_CONFIG.DATABASE,
  models: [
    User,
    Attendence,
    Calander,
    Holiday,
    ContactPerson,
    BankAccount,
    LeaveDetails,
    EventType,
    Announcements,
    ChatUser,
  ],
  logging: false,
});

export default databaseSetup;
