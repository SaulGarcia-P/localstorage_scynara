import {
  cancelSaleLocal,
  createSaleLocal,
  getSaleLocal,
  listSalesLocal,
} from "./localDatabase";

const response = (data) => Promise.resolve({ data });

export const getVentasRequest = () => response(listSalesLocal());
export const getVentaByIdRequest = (id) => response(getSaleLocal(id));
export const createVentaRequest = (data) => response(createSaleLocal(data));
export const cancelVentaRequest = (id) => response(cancelSaleLocal(id));
