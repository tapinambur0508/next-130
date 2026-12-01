import { API } from "@/lib/api";

import type { RegisterRequest, LoginRequest } from "@/types/auth";
import type { User } from "@/types/user";

export async function register(payload: RegisterRequest): Promise<User> {
  const { data } = await API.post<User>("/auth/register", payload, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return data;
}

export async function login(payload: LoginRequest): Promise<User> {
  const { data } = await API.post<User>("/auth/login", payload, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return data;
}
