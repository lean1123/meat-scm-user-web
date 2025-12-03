import apiClient from "./apiClient";
import type {
  CreateProductRequest,
  Product,
  SourceType,
  ProductCategory,
} from "../types";

export interface GetProductsParams {
  sourceType?: SourceType;
  category?: ProductCategory;
}

export const getProducts = async (params?: GetProductsParams) => {
  const res = await apiClient.get<Product[]>(`/products`, { params });
  return res.data;
};

export const createProducts = async (products: CreateProductRequest[]) => {
  const res = await apiClient.post<{ message: string; status: string }>(
    `/admin/products`,
    products
  );
  return res.data;
};
