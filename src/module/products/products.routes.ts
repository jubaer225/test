import { Router } from "express";

import {
  createProductController,
  getAllProductsController,
  getSingleProductController,
  updateProductController,
  deleteProductController,
} from "./products.controller.js";

const router = Router();

router.post("/create", createProductController);

router.get("/all", getAllProductsController);

router.get("/:id", getSingleProductController);

router.patch("/:id", updateProductController);

router.delete("/:id", deleteProductController);

export default router;
