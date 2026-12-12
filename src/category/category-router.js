import express from "express";
import { CategoryController } from "./category-controller.js";
import { CategoryService } from "./category-service.js";
import categoryValidator from "./category-validator.js";
import logger from "../config/logger.js";
import createHttpError from "http-errors";
const router = express.Router();

const categoryService = new CategoryService();
const categoryController = new CategoryController(categoryService, logger);

const asyncWrapper = (RequestHandler) => {
  return (req, res, next) => {
    Promise.resolve(RequestHandler(req, res, next)).catch((err) => {
      if (err instanceof Error) {
        return next(createHttpError(err.status || 500, err.message))
      }
      return next(createHttpError(500, "failed to create category"))
    })
  }
}

router.post("/", categoryValidator, asyncWrapper(categoryController.create))
router.get("/", asyncWrapper(categoryController.getAll));
router.get("/:id", asyncWrapper(categoryController.getById))
router.put("/:id", categoryValidator, asyncWrapper(categoryController.update))
router.delete("/:id", asyncWrapper(categoryController.delete))

export default router;
