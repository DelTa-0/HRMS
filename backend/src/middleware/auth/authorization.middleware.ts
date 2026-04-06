import { Request, Response, NextFunction } from "express";
import { EUserRole } from "../../modules/users/user.type";

const hasRole = (roles: EUserRole[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.payload;
    if (!user || !user.role) {
      return res.status(401).json({ message: "Authentication required" });
    }
    if (!roles.includes(user.role)) {
      return res
        .status(403)
        .json({ message: "Access denied: Insufficient permissions"});
    }
    next();
  };
};

export default hasRole;
