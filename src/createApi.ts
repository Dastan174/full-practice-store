import express from "express";
import productRouter from "./routes/products.route";
import authRouter from "./routes/auth.route";
import { logger } from "./middlewares/logger";
import cors from "cors";
import { errorHandler } from "./middlewares/errorHandler";

const createApi = () => {
  const app = express();
  app.use(express.json());
  // app.use(
  //   cors({
  //     origin: "http://localhost:5173",
  //   }),
  // );
  app.use(logger);

  app.use("/products", productRouter);
  app.use("/auth", authRouter);

  app.use(errorHandler);

  return app;
};

export default createApi;
