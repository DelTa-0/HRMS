import { IJWTPayload } from "../helpers/helper.types";

declare global {
  namespace Express {
    export interface Request {
      payload: IJWTPayload;
    }
  }
}
