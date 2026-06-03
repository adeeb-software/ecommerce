import {
  mockLogin,
  mockLogout,
  mockSignup,
} from "../../../mock/auth/auth.mock";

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

export const login = async (data: LoginRequest): Promise<LoginResponse> =>
  mockLogin(data);

export const signup = async (data: SignupRequest): Promise<void> =>
  mockSignup(data);

export const logout = async (): Promise<void> => mockLogout();
