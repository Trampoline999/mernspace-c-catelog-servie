import express from "express";
import { globalErrorHandler } from './common/middlewares/globalErrorHandler.js';
import categoryRouter from "./category/category-router.js";
import productRouter from "./product/product-router.js";
import cookieParser from "cookie-parser";

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use(express.urlencoded({ extended: false }));

app.use("/categories", categoryRouter);
app.use("/products", productRouter);
app.use(globalErrorHandler);

export default app;