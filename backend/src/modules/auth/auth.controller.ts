import { Request, Response, NextFunction } from "express";
import BaseController from "../base/controller.base";
import verifyEmailService from "../../service/mail.helper";
import { EmailError } from "../../errors/errors";
import { IAuthService } from "./auth.type";
import { IJWTPayload } from "../../helpers/helper.types";

class AuthController extends BaseController {
  private authService: IAuthService;
  constructor(authService: IAuthService) {
    super();
    this.authService = authService;
  }

  async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await this.authService.login(
        res,
        req.body.companyEmail,
        req.body.password,
      );
      return;
      // this.sendReponse(res, 200, "Logged In Sucessfully", data);
    } catch (err) {
      next(err);
    }
  }
  async getMe(req:Request,res:Response){
    const data=req.payload;
    return res.json({data})
  }
  async verifyEmail(req: Request, res: Response): Promise<void> {
    try {
      const token = req.query.token as string;
      await verifyEmailService(token);
      this.sendReponse(res, 200, "Email verified! log in to continue.");
    } catch (err) {
      throw new EmailError("some error occured while verifying");
    }
  }
}
export default AuthController;
