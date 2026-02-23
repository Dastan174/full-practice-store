import { Router } from "express";
import {
  deleteProductConroller,
  getOneProductConroller,
  getProductsConroller,
  postProductConroller,
} from "../controllers/products.controller";
import { authMiddleware } from "../middlewares/authMiddleware";

const router = Router();

router.post("/", authMiddleware, postProductConroller);
router.get("/", getProductsConroller);
router.get("/:id", getOneProductConroller);
router.delete("/:id", authMiddleware, deleteProductConroller);

export default router;
