import type { TCreateProductParms, TDeleteProductParams, TGetPaginatedProductsParams, TGetPagiProductResponse, TGetProductParams, TProductIdReponse, TUpdateProductParams } from "./ProductDtos.js";
import type { ProductModel } from "./ProductModel.js";

export default interface IProductRepository {
  createProduct(p: TCreateProductParms): Promise<TProductIdReponse>;
  deleteProduct(p: TDeleteProductParams): Promise<void>;
  getAllProducts(): Promise<ProductModel[]>;
  getProduct(p: TGetProductParams): Promise<ProductModel | null>;
  getPagiProducts(p: TGetPaginatedProductsParams): Promise<TGetPagiProductResponse>;
  updateProduct(p: TUpdateProductParams): Promise<TProductIdReponse>;
}