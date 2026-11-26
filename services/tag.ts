import axios from "axios";

import type { Tag } from "@/types/tag";

const API = axios.create({
  baseURL: "https://api.haponov.pp.ua/",
  headers: {
    Authorization: "Bearer 123456789",
  },
});

export async function getTags(): Promise<Tag[]> {
  const { data } = await API.get<Tag[]>("/tags");
  return data;
}
