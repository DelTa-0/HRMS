import AuthService from "./auth.service";
import AuthController from "./auth.controller";
import { userService } from "../users";
import { jwtHelper, passwordHelper } from "../../helpers";

const authService = new AuthService(userService, passwordHelper, jwtHelper);
const authController = new AuthController(authService);

export { authController, authService };
