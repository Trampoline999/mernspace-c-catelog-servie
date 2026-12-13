import express from "express";
import createHttpError from "http-errors";
import { ProductController } from "./product-controller.js";
import { ProductService } from "./product-service.js";
import productValidator from "./product-validator.js";
import logger from "../utils/logger.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { canAccess } from "../middlewares/permissions.middleware.js";


const router = express.Router();


const productService = new ProductService();
const productController = new ProductController(productService, logger);


const asyncWrapper = (requestHandler) => {
  return (req, res, next) => {
    Promise.resolve(requestHandler(req, res, next)).catch((err) => {
      if (err instanceof createHttpError.HttpError) {
        return next(err);
      }
      return next(createHttpError(500, err.message));
    });
  }
};

router.post("/", authenticate,
  canAccess(["admin"]), productValidator, asyncWrapper(productController.createProduct))
router.get("/", authenticate,
  canAccess(["admin"]), asyncWrapper(productController.getAllProducts))
router.get("/:id", authenticate,
  canAccess(["admin"]), asyncWrapper(productController.getProductById))
router.put("/:id", authenticate,
  canAccess(["admin"]), productValidator, asyncWrapper(productController.updateProduct))
router.delete("/:id", authenticate,
  canAccess(["admin"]), asyncWrapper(productController.deleteProduct))



export default router;