import {
  createProductLocal,
  deleteProductLocal,
  getProductLocal,
  listProductsLocal,
  updateProductLocal,
} from "./localDatabase";

const response = (data) => Promise.resolve({ data });

export const getProductsRequest = () => response(listProductsLocal());
export const getProductByIdRequest = (id) => response(getProductLocal(id));
export const createProductRequest = (data) =>
  response(createProductLocal(data));
export const updateProductRequest = (id, data) =>
  response(updateProductLocal(id, data));
export const deleteProductRequest = (id) =>
  response(deleteProductLocal(id));
