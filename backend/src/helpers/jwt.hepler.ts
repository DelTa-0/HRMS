import jwt from "jsonwebtoken";
import { JWT_CONFIG } from "../config/jwt.config";
import { IJWTHelper, IJWTPayload } from "./helper.types";
import CustomError from "../errors";

class JWTHelper implements IJWTHelper {
  verifyToken(token: string): IJWTPayload {
    try {
      return jwt.verify(token, JWT_CONFIG.SECRET!) as IJWTPayload;
    } catch (err) {
      throw new CustomError("Invalid token");
    }
  }
  decodeToken(token: string): IJWTPayload {
    const decodedData = jwt.decode(token, { json: true });
    console.log(decodedData, "checking data");
    if (!decodedData) {
      throw new CustomError("Unable to decode token");
    }
    return decodedData as IJWTPayload;
  }
  createToken(payload: IJWTPayload): string {
    return jwt.sign(payload, JWT_CONFIG.SECRET, {
      expiresIn: "1d",
    });
  }
}

export default JWTHelper;
