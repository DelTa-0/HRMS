import { Request, Response, NextFunction } from "express";
import { z, ZodError } from "zod";

import { StatusCodes } from "http-status-codes";

export function validateData(schema: z.ZodObject<any, any>) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        console.log(error);
        const errorMessages = error.issues.reduce((acc, val) => {
          const key = val.path[0];
          const value = val.message;
          //@ts-ignore
          acc[key] = value;
          console.log(acc);
          return acc;
        }, {});
        res.status(StatusCodes.UNPROCESSABLE_ENTITY).json({
          statusCode: StatusCodes.UNPROCESSABLE_ENTITY,
          message: "Validation Error",
          erros: errorMessages,
          data: error.stack,
        });
      } else {
        res
          .status(StatusCodes.INTERNAL_SERVER_ERROR)
          .json({ error: "Internal Server Error" });
      }
    }
  };
}
