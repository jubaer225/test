export interface ImageType {
  url: string;
  publicId: string;
};

type statusType = "draft" | "active" | "archive";

export interface IProduct {
  name: string;
  description: string;
  slug: string;

  price: number;
  compareAtPrice?: number;
  
  category: string;
  brand?: string;
  sku: string;

  images: ImageType[];
  status: statusType;
  stock: number;
}