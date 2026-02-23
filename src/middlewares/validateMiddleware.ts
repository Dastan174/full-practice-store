import { NextFunction, Request, Response } from "express";
import { ZodSchema } from "zod";

export const validateMiddleware = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    let bodySchema = schema.safeParse(req.body);

    if (!bodySchema.success) {
      return res.json({
        message: bodySchema.error.flatten().fieldErrors,
      });
    }

    req.body = bodySchema.data;
    next();
  };
};
