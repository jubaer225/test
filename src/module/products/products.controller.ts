import { CreateProduct, GetProducts, GetSingleProduct, UpdateProduct, DeleteProduct } from "./products.service.js";
import { Response, Request } from "express";
import { createProductSchema } from "./products.validation.js";
import { AppError } from "../../shared/error/AppError.js";

export const createProductController = async(req: Request, res: Response):Promise<void> => {
  const validateProduct = createProductSchema.parse(req.body)

  const product = await CreateProduct(validateProduct);

  res.status(201).json({
    success: true,
    message: "product Created Successfylly",
    data: product,
  })
}

export const getSingleProductController = async(req: Request, res: Response):Promise<void> => {
  const id = req.params.id as string;

  const product = await GetSingleProduct(id);

  if (!product) {
    throw new AppError(400,"product is not found")
  }
  
  res.status(200).json({
    success: true,
    message: "Featch Product sucessfully",
    data: product,
  })
}

export const getAllProductsController = async(req: Request, res: Response):Promise<void> => {
  const products = await GetProducts();

  if (!products) {
    throw new AppError(400, "Products is not found in the database")
  }

  res.status(200).json({
    success: true,
    message: "Featching All Products successfull",
    data: products,
  })
}

export const updateProductController = async(req: Request, res: Response):Promise<void> => {
  const id = req.params.id as string;
  const prductData = req.body;

  const updatedProduct = await UpdateProduct(id, prductData);

  if(!updatedProduct) {
    throw new AppError(400, "update Product is not found")
  }

  res.status(200).json({
    success: true,
    message: "Update product is successfull",
    data: updatedProduct,
  })
}

export const deleteProductController = async(req: Request, res: Response):Promise<void> => {
  const id = req.params.id as string;

  await DeleteProduct(id);

  res.status(200).json({
    success: true,
    message: "Product delete Successfull",
  })
}