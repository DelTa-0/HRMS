import { NextFunction, Request, Response } from "express";
import { IUserService } from "./user.type";
import BaseController from "../base/controller.base";
import path from "path";
import CustomError from "../../errors";
import { DATEONLY } from "sequelize";
import { file } from "pdfkit";
import { ensureUploadsFolder } from "../../utils/ensureUploads";
import { saveFile } from "../../helpers/file-helper/file.helper";
import { string } from "zod";
import { IChatUserService } from "../chat/chat.type";
class UserController extends BaseController {
  private userService: IUserService;
  private chatUserService: IChatUserService;
  constructor(userService: IUserService, chatUserService: IChatUserService) {
    super();
    this.userService = userService;
    this.chatUserService = chatUserService;
  }

  async createUser(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const userDetails = req.body;
      const filesData = req.files;
      const result = await this.userService.handleData(userDetails, filesData);
      const userData = result.userData;
      const bankDetails = result.bankDetails;
      const contactDetail = result.contactDetail;
      console.log(userData, "after check");
      if (!userData) {
        throw new CustomError("Enter all fields!", 400);
      }
      const user = await this.userService.createUser(
        userData,
        bankDetails,
        contactDetail,
      );
      //create user for chat (non-fatal: the account is created lazily on first /chat/token if this fails)
      try {
        await this.chatUserService.createTinodeUser(
          user.id,
          user.companyEmail,
          [user.firstName, user.lastName].filter(Boolean).join(" "),
        );
      } catch (chatErr) {
        console.error("Chat account creation failed:", chatErr);
      }
      console.log(user, "here in user controller");
      this.sendReponse(
        res,
        200,
        "user created successfully!!. verification email has been sent!",
        user,
      );
    } catch (err) {
      console.log(err);
      next(err);
    }
  }
  async getAllUser(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const user = await this.userService.getAllUser();
      this.sendReponse(res, 200, "all users data", user);
    } catch (err) {
      next(err);
    }
  }
  async getAllUserWithAttendenceDetail(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const date = req.query.attendence_date as string;
      const user = await this.userService.getAllUserWithAttendenceDetail(date);
      this.sendReponse(res, 200, "all users data", user);
    } catch (err) {
      next(err);
    }
  }
  async deleteUser(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const id = req.params.id;
      const user = await this.userService.deleteUser(id);
      this.sendReponse(res, 200, "deleted user", user);
    } catch (err) {
      next(err);
    }
  }
  async updateUser(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const id = req.params.id;
      const userDetails = req.body;
      const filesData = req.files;
      const result = await this.userService.handleUpdateData(
        userDetails,
        filesData,
      );
      const userData = result.userData;
      const bankDetails = result.bankDetails;
      const contactDetail = result.contactDetail;
      const updatedIUser = await this.userService.updateUser(
        id,
        userData,
        bankDetails,
        contactDetail,
      );
      this.sendReponse(res, 200, "user updated", updatedIUser);
    } catch (err) {
      next(err);
    }
  }
  //get profile
  // uploadAvatar = async (req: Request, res: Response) => {
  //   try {
  //     const userId = Number(req.body.userId);
  //     if (!req.file)
  //       return res.status(400).json({ message: "No file uploaded" });
  //     const updated = await this.userService.updateAvatar(
  //       userId,
  //       req.file.filename,
  //       req.file.originalname
  //     );

  //     const avatarUrl = `${req.protocol}://${req.get("host")}/uploads/${updated.filePath}`;

  //     res.json({ message: "Uploaded", user: updated, avatarUrl });
  //   } catch (err: any) {
  //     console.error("Upload error:", err.stack || err);
  //     res.status(500).json({ message: err.message || "Server error" });
  //   }
  // };

  getProfile = async (req: Request, res: Response) => {
    console.log("here checking");
    const email = req.payload.email;
    console.log(email, "checking id");
    const user = await this.userService.getUserByEmail(email);
    this.sendReponse(res, 200, "User profile details:", user);
  };
  getDetailById = async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);
      const user = await this.userService.getUserById(id);
      console.log(
        user?.dataValues.bankAccounts[0],
        "checking data backend user controller",
      );
      if (!user) return res.status(404).json({ message: "User not found" });
      this.sendReponse(res, 200, "User detail", user);
    } catch (err: any) {
      console.error("Get profile error:", err.stack || err);
      res.status(500).json({ message: err.message || "Server error" });
    }
  };
  createAttendence = async (req: Request, res: Response) => {
    try {
      const userId = req.payload.id;
      const data = req.body;
      data.userId = userId;
      data.attendence_date = new Date();
      console.log(data.attendence_date);
      const attendence = await this.userService.createAttendence(data);
      this.sendReponse(res, 200, "Attendence created", attendence);
    } catch (err) {
      throw new CustomError(`Some error while creating attendence ${err}`, 400);
    }
  };

  changePassword = async (req: Request, res: Response) => {
    const data = req.body.companyEmail;
    console.log(data, "checking data from frontend");
    const result = await this.userService.handleChangePasswordEmail(data);
    this.sendReponse(res, 200, "OTP has been sent to email!");
  };

  checkOTP = async (req: Request, res: Response) => {
    const otp = req.body.otp;
    const companyEmail = req.body.companyEmail;
    console.log(otp, companyEmail, "from front end");
    const result = await this.userService.handleOTP(otp, companyEmail);
    this.sendReponse(res, 200, "OTP verified!");
  };

  changePasswordNewPassword = async (req: Request, res: Response) => {
    const data = req.body.data;
    const companyEmail = req.body.companyEmail;
    console.log(data, companyEmail, "from front end");
    const result = await this.userService.handleNewPassword(data, companyEmail);
    this.sendReponse(res, 200, "Password changed successfully!");
  };
}

export default UserController;
