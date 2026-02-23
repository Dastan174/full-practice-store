import { NextFunction, Request, Response } from "express";
import { apiErrors } from "../utils/apiErrors";
import jwt from "jsonwebtoken";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const authHeaders = req.headers.authorization; // ["Bearer", "token"]
  const token = authHeaders?.split(" ")[1];

  if (!token) next(apiErrors.unauthorized("Unauthorized"));

  try {
    jwt.verify(token!, "fs-16");
    next();
  } catch (error) {
    next(error);
  }
};
