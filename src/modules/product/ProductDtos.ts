import type { ProductModel } from "./ProductModel.js";

export type TCreateProductParms = {
  name: string;
  description: string;
  price: number;
  stock: number;
};

export type TUpdateProductParams = {
  id: number;
  name?: string;
  description?: string;
  price?: number;
  stock?: number;
};

export type TGetProductParams = {
  id: number;
};

export type TDeleteProductParams = {
  id: number;
};

export type TProductIdReponse = {
  id: number;
};

type RequireAtLeastOne<T, Keys extends keyof T = keyof T> =
  Pick<T, Exclude<keyof T, Keys>> &
  {
    [K in Keys]-?: Required<Pick<T, K>> &
      Partial<Pick<T, Exclude<Keys, K>>>
  }[Keys]

export type TGetPaginatedProductsParams = {
  page: number;
  perPage: number;
  where: RequireAtLeastOne<{
    id?: number;
    name?: string;
    price?: number;
  }>;
  orderBy: RequireAtLeastOne<{
    name?: "asc" | "desc";
    price?: "asc" | "desc";
    stock?: "asc" | "desc";
    createdAt?: "asc" | "desc";
    updatedAt?: "asc" | "desc";
  }>;
};

export type TGetPagiProductResponse = {
    products: ProductModel[],
    totalCount: number
}