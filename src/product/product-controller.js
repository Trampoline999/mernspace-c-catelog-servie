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

    const product = {
      name,
      description,
      image,
      priceConfiguration:
        typeof priceConfiguration === "string"
          ? JSON.parse(priceConfiguration)
          : priceConfiguration,
      attributes:
        typeof attributes === "string" ? JSON.parse(attributes) : attributes,
      tenantId,
      categoryId,
      isPublish,
    };

    // #todo: image upload implementation

    const newProduct = await this.productService.create(product);

    this.logger.info(`Product created successfully with id: ${newProduct._id}`);

    return res.status(201).json({
      status: 201,
      data: newProduct,
      message: "Product created successfully"
    });
  };

  getAllProducts = async (req, res, next) => {
    const products = await this.productService.getAll();

    this.logger.info("Products fetched successfully");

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

    this.logger.info(`Product fetched successfully with id: ${product._id}`);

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

    this.logger.info(`Product updated successfully with id: ${product._id}`);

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

    this.logger.info(`Product deleted successfully with id: ${product._id}`);

    return res.status(200).json({
      status: 200,
      data: product,
      message: "Product deleted successfully"
    });
  };
}
