import express from "express";
import { globalErrorHandler } from './common/middlewares/globalErrorHandler.js';
import categoryRouter from "./category/category-router.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/categories", categoryRouter);
app.use(globalErrorHandler);

export default app;
