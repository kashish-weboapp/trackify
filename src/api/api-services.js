import { apiHandler } from "./api-handler";

export const getData = (url, auth = true) => apiHandler(url, "get", null, auth);

export const postData = (url, data, auth = true) =>
  apiHandler(url, "post", data, auth);

export const putData = (url, data, auth = true) =>
  apiHandler(url, "put", data, auth);

export const patchData = (url, data, auth = true) =>
  apiHandler(url, "patch", data, auth);

export const deleteData = (url, data, auth = true) =>
  apiHandler(url, "delete", data, auth);
