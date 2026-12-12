import CategoryModel from "./category-model.js"


export class CategoryService {
  async create(category) {
    const newCategory = new CategoryModel(category)
    return await newCategory.save()
  }

  async getAll() {
    return await CategoryModel.find();
  }
  async getbyId(id) {
    return await CategoryModel.findById(id);
  }

  async update(id, category) {
    return await CategoryModel.findByIdAndUpdate(id, category, { new: true })
  }

  async delete(id) {
    return await CategoryModel.findByIdAndDelete(id)
  }
}