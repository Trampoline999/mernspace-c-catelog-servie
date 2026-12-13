import express from "express";
import createHttpError from "http-errors";
import { ProductController } from "./product-controller.js"
import { ProductService } from "./product-service.js";
import logger from "../utils/logger.js";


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
  canAccess(["admin"]), asyncWrapper(productController.create))
router.get("/", authenticate,
  canAccess(["admin"]), asyncWrapper(productController.getAll))
router.get("/:id", authenticate,
  canAccess(["admin"]), asyncWrapper(productController.getById))
router.put("/:id", authenticate,
  canAccess(["admin"]), asyncWrapper(productController.update))
router.delete("/:id", authenticate,
  canAccess(["admin"]), asyncWrapper(productController.delete))



export default router;