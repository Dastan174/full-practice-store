import { Router } from "express";
import {
  loginController,
  registerController,
} from "../controllers/auth.controller";
import { validateMiddleware } from "../middlewares/validateMiddleware";
import { authSchema } from "../schemas/authSchema";

const router = Router();

router.post("/register", validateMiddleware(authSchema), registerController);
router.post("/login", validateMiddleware(authSchema), loginController);

export default router;
