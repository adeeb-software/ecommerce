import { getItem, setItem } from "../helpers/storage";

export interface MockUser {
  id: number;
  name: string;
  email: string;
  password: string;
}

export const USERS_STORAGE_KEY = "mock_users";

export const SEED_USERS: MockUser[] = [
  {
    id: 1,
    name: "مستخدم تجريبي",
    email: "demo@example.com",
    password: "password",
  },
  {
    id: 2,
    name: "Demo User",
    email: "user@shop.com",
    password: "123456",
  },
];

export function getUsers(): MockUser[] {
  const stored = getItem<MockUser[] | null>(USERS_STORAGE_KEY, null);
  if (!stored?.length) {
    setItem(USERS_STORAGE_KEY, SEED_USERS);
    return [...SEED_USERS];
  }
  return stored;
}

export function saveUsers(users: MockUser[]): void {
  setItem(USERS_STORAGE_KEY, users);
}

export function findUserByEmail(email: string): MockUser | undefined {
  return getUsers().find(
    (user) => user.email.toLowerCase() === email.toLowerCase(),
  );
}

export function createUser(
  data: Pick<MockUser, "name" | "email" | "password">,
): MockUser {
  const users = getUsers();
  const user: MockUser = {
    id: users.reduce((max, u) => Math.max(max, u.id), 0) + 1,
    ...data,
    email: data.email.toLowerCase(),
  };
  saveUsers([...users, user]);
  return user;
}
