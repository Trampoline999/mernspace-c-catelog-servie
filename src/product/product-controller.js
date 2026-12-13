import { validationResult } from "express-validator";
import createHttpError from "http-errors";

export class ProductController {
  constructor(productService, logger) {
    this.productService = productService;
    this.logger = logger;
  }
  async create(req, res, next) {
    const result = validationResult(req);

    if (!result.isEmpty()) {
      return next(createHttpError(400, result.array()[0].msg));
    }

    const { name, description, image, priceConfiguration, attributes, tenantId, categoryId, isPublish } = req.body;
  }
}
