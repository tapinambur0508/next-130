import { API } from "@/lib/api";

import type { Tag } from "@/types/tag";

export async function getTags(): Promise<Tag[]> {
  const { data } = await API.get<Tag[]>("http://localhost:3000/api/tags");
  return data;
}
