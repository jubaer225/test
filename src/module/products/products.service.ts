import { Product } from "./products.model.js";
import { createProductType, updateProductType } from "./products.validation.js";

export const CreateProduct = async(data:createProductType) => {
  const product = await Product.create(data);
  return product;
}

export const GetProducts = async() => {
  const products = await Product.find();

  return products;
}

export const GetSingleProduct = async(id: string) => {
  const product = await Product.findById(id);

  return product;
}

export const UpdateProduct = async(id: string, data: updateProductType) => {
  const product = await Product.findByIdAndUpdate(id, data)

  return product;
}

export const DeleteProduct = async(id: string) => {
  await Product.findByIdAndDelete(id)
}
