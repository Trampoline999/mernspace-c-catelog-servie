import ProductModel from "./product-model";

export class ProductService {

  async create(product) {
    try {

      const newProduct = new ProductModel(product);
      return await newProduct.save();
    } catch (error) {

    }
  }
}
