import { validationResult } from "express-validator";
import createHttpError from "http-errors";


export class CategoryController {

  constructor(categoryService, logger) {
    this.categoryService = categoryService;
    this.logger = logger;
    this.createCategory = this.createCategory.bind(this);
    this.getAllCategories = this.getAllCategories.bind(this);
    this.getCategoryById = this.getCategoryById.bind(this);
    this.updateCategory = this.updateCategory.bind(this);
    this.deleteCategory = this.deleteCategory.bind(this);
  }
  async createCategory(req, res, next) {

    const result = validationResult(req);

    if (!result.isEmpty()) {
      return next(createHttpError(400, result.array()[0].msg));
    }
    const { name, priceConfiguration, attributes } = req.body;

    const category = await this.categoryService.create({
      name,
      priceConfiguration,
      attributes,
    });
    this.logger.info("category created", { id: category._id });
    res.status(201).json({ message: "category created successfully", data: category });

  }


  async getAllCategories(req, res, next) {

    const categories = await this.categoryService.getAll();
    this.logger.info("categories fetched", { count: categories.length });
    res.status(200).json({ message: "categories fetched successfully", data: categories });
  }


  async getCategoryById(req, res, next) {
    const { id } = req.params;
    const categoryId = Number(id);

    if (!id || Number.isNaN(categoryId)) {
      return next(createHttpError(400, "Invalid category ID"));
    }

    const category = await this.categoryService.getById(categoryId);
    this.logger.info("category fetched", { id: category._id });
    res.status(200).json({ message: "category fetched successfully", data: category });
  }


  async updateCategory(req, res, next) {
    const { id } = req.params;
    const categoryId = Number(id);

    if (!id || Number.isNaN(categoryId)) {
      return next(createHttpError(400, "Invalid category ID"));
    }

    const result = validationResult(req);

    if (!result.isEmpty()) {
      return next(createHttpError(400, result.array()[0].msg));
    }

    const { name, priceConfiguration, attributes } = req.body;

    const category = await this.categoryService.update(categoryId, { name, priceConfiguration, attributes });
    this.logger.info("category updated", { id: category._id });
    res.status(200).json({ message: "category updated successfully", data: category });
  }



  async deleteCategory(req, res, next) {
    const { id } = req.params;
    const categoryId = Number(id);

    if (!id || Number.isNaN(categoryId)) {
      return next(createHttpError(400, "Invalid category ID"));
    }

    const category = await this.categoryService.delete(categoryId);
    this.logger.info("category deleted", { id: category._id });
    res.status(200).json({ message: "category deleted successfully", data: category });
  }

}
