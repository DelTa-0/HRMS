import UserController from "./user.controller";
import UserService from "./user.service";
import User from "./user.model";
import AuthService from "../auth/auth.service";
import { attendenceService } from "../attendence";
import Attendence from "../attendence/attendence.model";
import Holiday from "../holiday/holiday.model";
import { ContactPerson } from "../contact-person/contact-person.model";
import { BankAccount } from "../back-account/bank.model";
import LeaveDetails from "../leave/leave.model";
import { chatUserService } from "../chat";

const userService = new UserService(User, Attendence, Holiday,ContactPerson,BankAccount,LeaveDetails);

const userController = new UserController(userService,chatUserService);

export { userController, userService };
