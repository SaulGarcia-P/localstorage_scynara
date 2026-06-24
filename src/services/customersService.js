import {
  createCustomerLocal,
  deleteCustomerLocal,
  getCustomerLocal,
  listCustomersLocal,
  updateCustomerLocal,
} from "./localDatabase";

const response = (data) => Promise.resolve({ data });

export const getClientesRequest = () => response(listCustomersLocal());
export const getClienteRequest = (id) => response(getCustomerLocal(id));
export const createClienteRequest = (data) =>
  response(createCustomerLocal(data));
export const updateClienteRequest = (id, data) =>
  response(updateCustomerLocal(id, data));
export const deleteClienteRequest = (id) =>
  response(deleteCustomerLocal(id));
