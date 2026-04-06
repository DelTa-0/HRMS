import User from "./user.model";
import { EStatus, INewPassword, IUser, IUserService } from "./user.type";
import { passwordHelper } from "../../helpers/index";
import CustomError from "../../errors";
import { NotFoundError } from "../../errors/errors";
import crypto from "crypto";
import eventBus from "../../utils/eventBus";
import {
  EAttendence,
  EPresent,
  IAttendence,
} from "../attendence/attendence.type";
import Attendence from "../attendence/attendence.model";
import Holiday from "../holiday/holiday.model";
import { Op, Sequelize, Transaction, where } from "sequelize";
import databaseSetup from "../../setup/database.setup";
import { ContactPerson } from "../contact-person/contact-person.model";
import { BankAccount } from "../back-account/bank.model";
import { IBankDetail } from "../back-account/bank.type";
import { IContactPerson } from "../contact-person/contact-person.type";
import path from "path";
import { ensureUploadsFolder } from "../../utils/ensureUploads";
import { saveFile } from "../../helpers/file-helper/file.helper";
import LeaveDetails from "../leave/leave.model";
import { ELeaveStatus } from "../leave/leave.type";
import { attribute } from "@sequelize/core/lib/expression-builders/attribute";
import { Value } from "@sequelize/core";

class UserService implements IUserService {
  private userModel: typeof User;
  private attendenceModel: typeof Attendence;
  private holidayModel: typeof Holiday;
  private contactPersonModel: typeof ContactPerson;
  private bankAccountModel: typeof BankAccount;
  private leaveDetailsModel: typeof LeaveDetails;
  constructor(
    userModel: typeof User,
    attendenceModel: typeof Attendence,
    holidayModel: typeof Holiday,
    contactPersonModel: typeof ContactPerson,
    bankAccountModel: typeof BankAccount,
    leaveDetailsModel: typeof LeaveDetails,
  ) {
    this.userModel = userModel;
    this.attendenceModel = attendenceModel;
    this.holidayModel = holidayModel;
    this.contactPersonModel = contactPersonModel;
    this.bankAccountModel = bankAccountModel;
    this.leaveDetailsModel = leaveDetailsModel;
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const user = User.findOne({ where: { companyEmail: email } });
    return user;
  }
  async createUser(
    data: IUser,
    bankDetail: IBankDetail,
    contactDetail: IContactPerson,
  ): Promise<User> {
    let t: Transaction | null = null;
    try {
      t = await databaseSetup.transaction();

      const checkUserExits = await this.getUserByEmail(data.companyEmail);
      if (checkUserExits) {
        throw new CustomError("User already exists", 409);
      }
      const hashedPassword = await passwordHelper.bcryptEncryption(
        data.password,
      );
      const token = crypto.randomBytes(32).toString("hex");
      const user = await this.userModel.create(
        {
          ...data,
          password: hashedPassword,
          verificationToken: token,
        },
        { transaction: t },
      );
      await this.contactPersonModel.create(
        {
          ...(Array.isArray(contactDetail) ? contactDetail[0] : contactDetail),
          userId: user.getDataValue("id"),
        },
        { transaction: t },
      );
      await this.bankAccountModel.create(
        {
          ...(Array.isArray(bankDetail) ? bankDetail[0] : bankDetail),
          userId: user.getDataValue("id"),
        },
        { transaction: t },
      );
      await t.commit();
      eventBus.emit("userCreated", {
        email: user.companyEmail,
        password: data.password,
        token,
      });
      return user;
    } catch (err) {
      if (t) await t.rollback();
      throw err;
    }
  }

  async getAllUserWithAttendenceDetail(date: string): Promise<User[]> {
    const checkIfLeaveExist = await this.leaveDetailsModel.findAll({
      where: {
        startDate: { [Op.lte]: date },
        endDate: { [Op.gte]: date },
        leaveStatus: ELeaveStatus.APPROVED,
      },
    });
    for (const leave of checkIfLeaveExist) {
      const exists = await this.attendenceModel.findOne({
        where: {
          userId: leave.userId,
          attendenceDate: date,
        },
      });

      if (!exists) {
        await this.attendenceModel.create({
          userId: leave.userId,
          attendenceDate: new Date(date),
          presence: EAttendence.LEAVE,
          presenceType: EPresent.LEAVE,
          description: leave.leaveReason,
        });
      }
    }

    console.log(checkIfLeaveExist, "checking here for attendence");
    return this.userModel.findAll({
      include: [
        {
          model: Attendence,
          required: false,
          attributes: ["presence", "presenceType", "attendenceDate"],
          where: { attendenceDate: date },
          order: [["attendenceDate", "ASC"]],
          limit: 1,
        },
      ],
    });
  }
  async getAllUser(): Promise<User[]> {
    return this.userModel.findAll();
  }

  async deleteUser(id: string): Promise<number> {
    return await this.userModel.destroy({ where: { id } });
  }
  async getUserProfile(id: string): Promise<User | null> {
    const user = this.userModel.findOne({ where: { id: id } });
    return user;
  }
  async getUserById(id: number): Promise<User | null> {
    const user = await this.userModel.findOne({
      include: [
        { model: this.bankAccountModel },
        { model: this.contactPersonModel },
      ],
      where: { id },
    });

    if (!user) {
      throw new CustomError("User doesnot exist!", 422);
    }
    return user;
  }
  // async updateAvatar(
  //   userId: number,
  //   filePath: string,
  //   orignalName: string,
  // ): Promise<User> {
  //   const user = await User.findByPk(userId);
  //   if (!user) throw new Error("User not found");
  //   user.filePath = filePath;
  //   user.orignalName = orignalName;
  //   await user.save();
  //   return user;
  // }
  async updateUser(
    id: string,
    data: IUser,
    bankDetail: IBankDetail,
    contactDetail: IContactPerson,
  ): Promise<User> {
    try {
      const checkUserExits = await this.getUserByEmail(data.companyEmail);
      if (!checkUserExits) {
        throw new CustomError("Employee doesn't exist", 409);
      }
      await databaseSetup.transaction(async (t) => {
        const hashedPassword = await passwordHelper.bcryptEncryption(
          data.password,
        );
        await this.userModel.update(
          {
            ...data,
            password: hashedPassword,
          },
          {
            where: { id },
            transaction: t,
          },
        );
        await this.contactPersonModel.update(
          {
            ...(Array.isArray(contactDetail)
              ? contactDetail[0]
              : contactDetail),
            userId: id,
          },
          {
            where: { userId: id },
            transaction: t,
          },
        );
        await this.bankAccountModel.update(
          {
            ...(Array.isArray(bankDetail) ? bankDetail[0] : bankDetail),
          },
          {
            where: {
              userId: id,
            },
            transaction: t,
          },
        );
      });
      const user = await this.userModel.findByPk(id);
      return user as User;
    } catch (error) {
      console.error("Transaction failed; all changes rolled back.", error);
      throw new Error("Failed to update user data.");
    }
  }
  async createAttendence(data: IAttendence): Promise<IAttendence | null> {
    const holiday = await this.holidayModel.findOne({
      where: { holidayDate: data.attendenceDate },
    });
    if (holiday) {
      throw new CustomError(
        `Cannot create attendence on holiday! (${holiday.description || "Holiday"})`,
        400,
      );
    }
    const alreadyAttendenceCreated = await this.attendenceModel.findOne({
      where: { userId: data.userId, attendenceDate: data.attendenceDate },
    });
    console.log(alreadyAttendenceCreated, "already created");
    if (alreadyAttendenceCreated) {
      throw new CustomError("Already done attendence for day", 400);
    }
    const attendence = await this.attendenceModel.create(data);
    return attendence;
  }
  async handleData(data: any, fileData: any): Promise<any> {
    const userData = data;
    const {
      contactName,
      contactRelation,
      contactPhoneNumber,
      additionalContactName,
      additionalContactRelation,
      additionalContactPhoneNumber,
    } = data;
    const contactDetail = {
      contactName,
      contactRelation,
      contactPhoneNumber,
      additionalContactName,
      additionalContactPhoneNumber,
      additionalContactRelation,
      userId: userData.id,
    };

    console.log("Upload data", data);
    console.log("file data", fileData);
    console.log(contactDetail, "contact details");
    const { bankName, accountNumber, branchName } = data;
    const bankDetails = {
      bankName,
      accountNumber,
      branchName,
      userId: userData.id,
    };
    console.log(bankDetails, "bank details");
    const files = fileData as {
      [fieldname: string]: Express.Multer.File[];
    };
    if (
      !files.citizenshipImage ||
      !files.nationalIdImage ||
      !files.transcriptImage
    ) {
      throw new CustomError("Upload all the required images", 422);
    }
    const citizenshipFile = files?.citizenshipImage[0];
    const nationalIdFile = files?.nationalIdImage[0];
    const transcriptFile = files?.transcriptImage[0];
    const citizenship_image = path.join(
      ensureUploadsFolder(),
      citizenshipFile?.originalname,
    );
    const national_id_image = path.join(
      ensureUploadsFolder(),
      nationalIdFile?.originalname,
    );
    const transcript_image = path.join(
      ensureUploadsFolder(),
      transcriptFile?.originalname,
    );
    userData.citizenshipImage = citizenship_image;
    userData.nationalIdImage = national_id_image;
    userData.transcriptImage = transcript_image;
    saveFile(citizenshipFile);
    saveFile(nationalIdFile);
    saveFile(transcriptFile);
    // userData.role = "hr";
    // userData.status = "active";
    // userData.enrollDate = "2025";
    // userData.leaveBalance = 15;
    return { userData, contactDetail, bankDetails };
  }
  async handleUpdateData(data: any, fileData: any): Promise<any> {
    const userData = data;

    const {
      contactName,
      contactRelation,
      contactPhoneNumber,
      additionalContactName,
      additionalContactRelation,
      additionalContactPhoneNumber,
    } = data;

    const contactDetail = {
      contactName,
      contactRelation,
      contactPhoneNumber,
      additionalContactName,
      additionalContactPhoneNumber,
      additionalContactRelation,
      userId: userData.id,
    };

    const { bankName, accountNumber, branchName } = data;

    const bankDetails = {
      bankName,
      accountNumber,
      branchName,
      userId: userData.id,
    };

    const files = fileData as {
      [fieldname: string]: Express.Multer.File[];
    };

    const citizenshipFile = files?.citizenshipImage?.[0];
    const nationalIdFile = files?.nationalIdImage?.[0];
    const transcriptFile = files?.transcriptImage?.[0];

    const citizenship_image = citizenshipFile
      ? path.join(ensureUploadsFolder(), citizenshipFile.originalname)
      : null;

    const national_id_image = nationalIdFile
      ? path.join(ensureUploadsFolder(), nationalIdFile.originalname)
      : null;

    const transcript_image = transcriptFile
      ? path.join(ensureUploadsFolder(), transcriptFile.originalname)
      : null;

    userData.citizenshipImage = citizenship_image;
    userData.nationalIdImage = national_id_image;
    userData.transcriptImage = transcript_image;

    if (citizenshipFile) saveFile(citizenshipFile);
    if (nationalIdFile) saveFile(nationalIdFile);
    if (transcriptFile) saveFile(transcriptFile);

    return { userData, contactDetail, bankDetails };
  }
  async handleChangePasswordEmail(data: string): Promise<string> {
    const checkUserExits = await this.getUserByEmail(data);
    if (!checkUserExits) {
      throw new CustomError("Invalid email!", 400);
    }
    const token = crypto.randomInt(100000, 1000000).toString();
    console.log(token);
    await this.userModel.update(
      { verificationToken: token },
      { where: { companyEmail: data } },
    );

    eventBus.emit("changePassword", {
      email: data,
      token,
    });

    return "Verification email sent";
  }
  async handleOTP(otp: string, companyEmail: string): Promise<any> {
    const user = await this.getUserByEmail(companyEmail);
    if (user?.verificationToken == otp) {
      await this.userModel.update(
        { verificationToken: null, otpVerified: true },
        { where: { companyEmail: companyEmail } },
      );
    } else {
      throw new CustomError("Invalid OTP", 400);
    }
  }
  async handleNewPassword(
    data: INewPassword,
    companyEmail: string,
  ): Promise<any> {
    const user = await this.getUserByEmail(companyEmail);
    if (!user) {
      throw new CustomError("Invalid credential");
    } else {
      if (user.otpVerified === true) {
        if (data.oldPassword != data.newPassword) {
          throw new CustomError("Enter valid password");
        }
        const hashedPassword = await passwordHelper.bcryptEncryption(
          data.oldPassword,
        );
        const res = await this.userModel.update(
          { password: hashedPassword, otpVerified: false },
          { where: { companyEmail: companyEmail } },
        );
        return res;
      }
    }
  }
}

export default UserService;
