import AuthMiddleware from "./auth.middleware";
import JWTHelper from "../../helpers/jwt.hepler";

const jwtHelper = new JWTHelper();
const authMiddleware = new AuthMiddleware(jwtHelper);

export { jwtHelper, authMiddleware };
