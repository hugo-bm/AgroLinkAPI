import { Request } from "express";
import { AppError } from "../errors/AppError";


export function assertAuthenticated(
  req: Request
): asserts req is Request & { user: Express.UserPayload } {
  if (!req.user) {
    throw new AppError("Unauthorized", 401);
  }
}