import { api } from "./api";

export const login = async (credentials) => {
  const response = await api.post("/api/users/login", credentials);
  console.log(response.data)
 
  return response.data;
};