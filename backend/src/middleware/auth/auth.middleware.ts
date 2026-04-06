import { Request, Response, NextFunction } from "express";
import { IJWTHelper } from "../../helpers/helper.types";
class AuthMiddleware {
  private jwtHelper: IJWTHelper;

  constructor(jwtHelper: IJWTHelper) {
    this.jwtHelper = jwtHelper;
  }

  auth = async (req: Request, _res: Response, next: NextFunction) => {
    console.log("data here");
    const accessToken: string =
      req.cookies?.accessToken ?? req.header("Authorization");
    console.log(accessToken, "here to check token");
    if (!accessToken) {
      throw new Error("No Authorization Token");
    }
    const splitHeaders = accessToken.split(" ");
    if (splitHeaders[0] !== "Bearer") {
      throw new Error("Token must be of Bearer type");
    }
    const token = splitHeaders[1];
    if (!token) {
      throw new Error("Token not found");
    }
    const verifyToken = this.jwtHelper.verifyToken(token);
    if (!verifyToken) {
      throw new Error("Unauthorized");
    }
    const decodedUserData = this.jwtHelper.decodeToken(token);
    req.payload = decodedUserData;
    next();
  };
}

export default AuthMiddleware;
