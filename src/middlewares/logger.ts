import { NextFunction, Request, Response } from "express";

export const logger = (req: Request, _: Response, next: NextFunction) => {
  console.log(
    `
    time       url      method
    ${new Date()}   ${req.url}    =>   ${req.method}
    `,
  );

  next();
};
