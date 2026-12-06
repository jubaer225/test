import { ImageType, IProduct } from "./products.types.js";
import { Schema, model } from "mongoose";

export const imageSchema = new Schema<ImageType>(
  {
    url: {
      type: String,
      required: true,
      trim: true,
    },
    publicId: {
      type: String,
      required: true,
      trim: true,
    }
  },
  {
    _id: false,
  }
)

export const productSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    compareAtPrice: {
      type: Number,
      min: 0,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    brand: {
      type: String,
      trim: true,
    },
    sku: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
      unique: true,
    },
    images: {
      type: [imageSchema],
      default: [],
    },
    status: {
      type: String,
      enum: ["draft", "active", "archive"],
      default: "draft",
    },
    stock: {
      type: Number,
      required: true,
      min: 0,
      default: 1,
    }
  },
  {
    timestamps: true,
  }
)

export const Product = model<IProduct>("Product", productSchema);