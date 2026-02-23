import { NextFunction, Request, Response } from "express";
import { loginService, registerService } from "../services/auth.service";

export const registerController = async (
  req: Request<{}, {}, { email: string; password: string }>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;
    const result = await registerService(email, password);

    res.status(201).json({
      message: "registered successfully",
      user: result,
    });
  } catch (error: any) {
    next(error);
  }
};

export const loginController = async (
  req: Request<
    {},
    {},
    {
      email: string;
      password: string;
    }
  >,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;
    const data = await loginService(email, password);

    res.status(201).json({
      message: "loginned",
      data,
    });
  } catch (error: any) {
    next(error);
  }
};
