import {
  createSupplierLocal,
  deleteSupplierLocal,
  getSupplierLocal,
  listCategoriesLocal,
  listSuppliersLocal,
  updateSupplierLocal,
} from "./localDatabase";

const response = (data) => Promise.resolve({ data });

export const getCategoriasRequest = () => response(listCategoriesLocal());
export const getProveedoresRequest = () => response(listSuppliersLocal());
export const getProveedorByIdRequest = (id) =>
  response(getSupplierLocal(id));
export const createProveedorRequest = (data) =>
  response(createSupplierLocal(data));
export const updateProveedorRequest = (id, data) =>
  response(updateSupplierLocal(id, data));
export const deleteProveedorRequest = (id) =>
  response(deleteSupplierLocal(id));
