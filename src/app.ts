import express from "express"

import productRoutes from "./module/products/products.routes.js"
import { notFoundHandler } from "./middlewares/not-found.middleware.js";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();

app.use(express.json());


app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Hello world",
  })
})

app.use("/api/products", productRoutes)

app.use(notFoundHandler);

app.use(errorHandler);

export default app;