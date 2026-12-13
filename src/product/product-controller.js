import { validationResult } from "express-validator";
import createHttpError from "http-errors";

export class ProductController {
  constructor(productService, logger) {
    this.productService = productService;
    this.logger = logger;
  }

  createProduct = async (req, res, next) => {
    const result = validationResult(req);

    if (!result.isEmpty()) {
      return next(createHttpError(400, result.array()[0].msg));
    }

    const { name, description, image, priceConfiguration, attributes, tenantId, categoryId, isPublish } = req.body;

    //todo: image upload
    const product = await this.productService.create({
      name,
      description,
      image,
      priceConfiguration,
      attributes,
      tenantId,
      categoryId,
      isPublish
    });

    this.logger(200, `Product created successfully with id: ${product._id}`);

    return res.status(201).json({
      status: 201,
      data: product,
      message: "Product created successfully"
    });
  };

  getAllProducts = async (req, res, next) => {
    const products = await this.productService.getAll();

    this.logger(200, "Products fetched successfully");

    return res.status(200).json({
      status: 200,
      data: products,
      message: "Products fetched successfully"
    });
  };

  getProductById = async (req, res, next) => {
    const { id } = req.params;
    const productId = Number(id);

    if (!id || Number.isNaN(productId)) {
      return next(createHttpError(400, "Invalid product ID"));
    }

    const product = await this.productService.getById(productId);

    this.logger(200, `Product fetched successfully with id: ${product._id}`);

    return res.status(200).json({
      status: 200,
      data: product,
      message: "Product fetched successfully"
    });
  };

  updateProduct = async (req, res, next) => {
    const { id } = req.params;
    const productId = Number(id);

    if (!id || Number.isNaN(productId)) {
      return next(createHttpError(400, "Invalid product ID"));
    }

    const result = validationResult(req);

    if (!result.isEmpty()) {
      return next(createHttpError(400, result.array()[0].msg));
    }

    const { name, description, image, priceConfiguration, attributes, tenantId, categoryId, isPublish } = req.body;

    const product = await this.productService.update(productId, {
      name,
      description,
      image,
      priceConfiguration,
      attributes,
      tenantId,
      categoryId,
      isPublish
    });

    this.logger(200, `Product updated successfully with id: ${product._id}`);

    return res.status(200).json({
      status: 200,
      data: product,
      message: "Product updated successfully"
    });
  };

  deleteProduct = async (req, res, next) => {
    const { id } = req.params;
    const productId = Number(id);

    if (!id || Number.isNaN(productId)) {
      return next(createHttpError(400, "Invalid product ID"));
    }

    const product = await this.productService.delete(productId);

    this.logger(200, `Product deleted successfully with id: ${product._id}`);

    return res.status(200).json({
      status: 200,
      data: product,
      message: "Product deleted successfully"
    });
  };
}
