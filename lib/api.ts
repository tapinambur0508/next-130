import axios from "axios";

import type { AxiosError } from "axios";

export type ApiError = AxiosError<{ error: string }>;

export const API = axios.create({
  baseURL: "http://localhost:3000/api",
});
