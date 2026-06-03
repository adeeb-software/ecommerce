import { delay } from "../helpers/delay";
import { rejectWith } from "../helpers/response";
import { removeItem, setItem } from "../helpers/storage";
import { createUser, findUserByEmail } from "../db/users";

const TOKEN_KEY = "token";
const USER_KEY = "user";

export interface MockLoginRequest {
  email: string;
  password: string;
}

export interface MockLoginResponse {
  token: string;
  user: {
    id: number;
    email: string;
    name: string;
  };
}

export interface MockSignupRequest {
  name: string;
  email: string;
  password: string;
}

function createToken(userId: number): string {
  return `mock-token-${userId}-${Date.now()}`;
}

function persistAuthSession(
  token: string,
  user: MockLoginResponse["user"],
): void {
  // Plain string — matches AuthProvider / api client interceptor
  localStorage.setItem(TOKEN_KEY, token);
  setItem(USER_KEY, user);
}

export async function mockLogin(
  data: MockLoginRequest,
): Promise<MockLoginResponse> {
  await delay();

  const user = findUserByEmail(data.email);

  if (!user || user.password !== data.password) {
    return rejectWith("Invalid email or password", 401);
  }

  const token = createToken(user.id);
  const sessionUser = {
    id: user.id,
    email: user.email,
    name: user.name,
  };

  persistAuthSession(token, sessionUser);

  return { token, user: sessionUser };
}

export async function mockSignup(data: MockSignupRequest): Promise<void> {
  await delay();

  if (findUserByEmail(data.email)) {
    return rejectWith("Email already registered", 409);
  }

  createUser({
    name: data.name,
    email: data.email,
    password: data.password,
  });
}

export async function mockLogout(): Promise<void> {
  await delay(200);
  localStorage.removeItem(TOKEN_KEY);
  removeItem(USER_KEY);
}
