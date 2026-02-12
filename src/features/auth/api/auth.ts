import apiClient from "../../../core/api/client";
// types
export interface LoginRequest {
  email: string;
  password: string;
}
export interface LoginResponse {
  token: string;
  user: {
    id: number;
    email: string;
    name: string;
  };
}

export interface SignupRequest {
  name: string;
  email: string;
  password: string;
}

// Auth APIs

export const login = async (data: LoginRequest): Promise<LoginResponse> => {
  const response = await apiClient.post<LoginResponse>("/auth/login", data);

  return response.data;
};

export const signup = async (data: SignupRequest): Promise<void> => {
  await apiClient.post("/users", data);
};

export const logout = async (): Promise<void> => {
  await apiClient.post("/auth/logout");
};
