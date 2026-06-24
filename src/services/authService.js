import {
  clearSession,
  createEvaluationLocal,
  createUserLocal,
  deleteUserLocal,
  getProfileLocal,
  listPublicEvaluationsLocal,
  listUsersLocal,
  loginLocal,
  registerLocal,
  updateUserLocal,
} from "./localDatabase";

const response = async (data) => ({ data: await data });

export const loginRequest = (data) => response(loginLocal(data));
export const registerRequest = (data) => response(registerLocal(data));
export const getProfileRequest = () => response(getProfileLocal());
export const getUsersRequest = () => response(listUsersLocal());
export const createUserRequest = (data) => response(createUserLocal(data));
export const updateUserRequest = (id, data) =>
  response(updateUserLocal(id, data));
export const deleteUserRequest = (id) => response(deleteUserLocal(id));
export const createEvaluationRequest = (data) =>
  response(createEvaluationLocal(data));
export const getPublicEvaluationsRequest = () =>
  response({ success: true, data: listPublicEvaluationsLocal() });
export const logoutRequest = () => {
  clearSession();
  return response(true);
};
