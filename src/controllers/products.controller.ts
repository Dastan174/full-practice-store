import { NextFunction, Request, Response } from "express";
import {
  deleteProductService,
  getOneProductService,
  getProductsService,
  postProductService,
} from "../services/product.service";

export const postProductConroller = async (
  req: Request<
    {},
    {},
    {
      title: string;
      price: number;
      description: string;
      image: string;
    }
  >,
  res: Response,
  next: NextFunction,
) => {
  try {
    const body = req.body;
    const result = await postProductService(body);

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: result,
    });
  } catch (error: any) {
    next(error);
  }
};

export const getProductsConroller = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await getProductsService();
    res.status(201).json({
      message: "All products are here",
      data: result,
    });
  } catch (error: any) {
    next(error);
  }
};
export const getOneProductConroller = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);
    const result = await getOneProductService(id);
    res.status(201).json({
      message: "One product is here",
      data: result,
    });
  } catch (error: any) {
    next(error);
  }
};

export const deleteProductConroller = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = Number(req.params.id);
    const result = await deleteProductService(id);

    res.status(201).json({
      message: "Deleted succesfully",
      deleted: result,
    });
  } catch (error: any) {
    next(error);
  }
};
