import express from "express";
import createHttpError from "http-errors";
import { CategoryController } from "./category-controller.js";
import { CategoryService } from "./category-service.js";
import categoryValidator from "./category-validator.js";
import logger from "../config/logger.js";
import { authenticate } from "../common/middlewares/authenticate.js";
import { canAccess } from "../common/middlewares/canAccess.js";
const router = express.Router();

const categoryService = new CategoryService();
const categoryController = new CategoryController(categoryService, logger);

const asyncWrapper = (requestHandler) => (req, res, next) => {
  Promise.resolve(requestHandler(req, res, next)).catch((err) => {
    if (err instanceof createHttpError.HttpError) {
      return next(err);
    }
    return next(createHttpError(500, err.message));
  });
};

router.post(
  "/",
  authenticate,
  canAccess(["admin"]),
  categoryValidator,
  asyncWrapper(categoryController.createCategory),
);
router.get("/", authenticate, canAccess(["admin"]), asyncWrapper(categoryController.getAllCategories));
router.get("/:id", authenticate, canAccess(["admin"]), asyncWrapper(categoryController.getCategoryById));
router.put(
  "/:id",
  authenticate,
  canAccess(["admin"]),
  categoryValidator,
  asyncWrapper(categoryController.updateCategory),
);
router.delete("/:id", authenticate, canAccess(["admin"]), asyncWrapper(categoryController.deleteCategory));

export default router;
