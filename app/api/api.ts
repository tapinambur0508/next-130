import axios from "axios";

import type { AxiosError } from "axios";

export type ApiError = AxiosError<{ error: string }>;

export const API = axios.create({
  baseURL: "https://api.haponov.pp.ua/",
  headers: {
    Authorization: "Bearer 123456789",
  },
});
