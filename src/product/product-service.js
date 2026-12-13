import ProductModel from "./product-model.js";

export class ProductService {

  async create(product) {
    try {
      const newProduct = new ProductModel(product);
      return await newProduct.save();
    } catch (error) {
      throw error;
    }
  }

  async getAll() {
    try {
      return await ProductModel.find({});
    } catch (error) {
      throw error;
    }
  }

  async getById(id) {
    try {
      return await ProductModel.findById(id);
    } catch (error) {
      throw error;
    }
  }

  async update(id, product) {
    try {
      return await ProductModel.findByIdAndUpdate(id, product, { new: true });
    } catch (error) {
      throw error;
    }
  }

  async delete(id) {
    try {
      return await ProductModel.findByIdAndDelete(id);
    } catch (error) {
      throw error;
    }
  }
}
