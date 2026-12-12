import createHttpError from "http-errors";
import mongoose from "mongoose";
import CategoryModel from "./category-model.js";

const assertValidId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError(400, "Invalid category id");
  }
};

export class CategoryService {
  async create(category) {
    const newCategory = new CategoryModel(category);
    return newCategory.save();
  }

  async getAll() {
    return CategoryModel.find().sort({ createdAt: -1 });
  }

  async getById(id) {
    assertValidId(id);

    const category = await CategoryModel.findById(id);
    if (!category) {
      throw createHttpError(404, "Category not found");
    }

    return category;
  }

  async update(id, category) {
    assertValidId(id);

    const updatedCategory = await CategoryModel.findByIdAndUpdate(
      id,
      category,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedCategory) {
      throw createHttpError(404, "Category not found");
    }

    return updatedCategory;
  }

  async delete(id) {
    assertValidId(id);

    const deletedCategory = await CategoryModel.findByIdAndDelete(id);
    if (!deletedCategory) {
      throw createHttpError(404, "Category not found");
    }

    return deletedCategory;
  }
}
