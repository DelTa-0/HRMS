import { EUserRole, IUserService } from "../users/user.type";
import { ForbiddenError, NotFoundError } from "../../errors/errors";
import { IJWTHelper, IPasswordHelper } from "../../helpers/helper.types";
import { Response } from "express";
import CustomError from "../../errors";
import {IHr} from "./auth.type"
import { error } from "console";

class AuthService {
  private userService: IUserService;
  private passwordHelper: IPasswordHelper;
  private jwtHelper: IJWTHelper;
  constructor(
    userService: IUserService,
    passwordHelper: IPasswordHelper,
    jwtHelper: IJWTHelper,
  ) {
    this.userService = userService;
    this.passwordHelper = passwordHelper;
    this.jwtHelper = jwtHelper;
  }

  async login(res: Response, email: string, password: string) {
    const checkUser = await this.userService.getUserByEmail(email);
    if (!checkUser) {
      throw new NotFoundError("Invalid credentials!");
    }

    const hashedPassword = checkUser.getDataValue("password");
    const checkPassword = await this.passwordHelper.bcryptCompare(
      password,
      hashedPassword,
    );
    if (!checkPassword) {
      throw new ForbiddenError("Invalid credentials!");
    }

    if (!checkUser?.verified) {
      throw new CustomError("Please verify your email to continue!");
    }
   
    const role = checkUser.role;
    if(!(role == EUserRole.SUPER_ADMIN || role == EUserRole.HR)){
      throw new CustomError("Unauthorized user!",401);
    }

    const payload = {
      id: checkUser.getDataValue("id"),
      email: checkUser.getDataValue("companyEmail"),
      role: checkUser.getDataValue("role"),
    };

    const accessToken = this.jwtHelper.createToken(payload);
    // localStorage.setItem('token',accessToken)
    // res.cookie("accessToken", accessToken);
    res.json({accessToken})
  }
}

export default AuthService;
