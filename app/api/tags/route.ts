import { NextResponse } from "next/server";

import { API, type ApiError } from "../api";

import type { Tag } from "@/types/tag";

// GET /api/tags
export async function GET() {
  try {
    const { data } = await API.get<Tag[]>("/tags");

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      {
        error:
          (error as ApiError).response?.data.error ??
          (error as ApiError).message,
      },
      {
        status: (error as ApiError).status ?? 500,
      },
    );
  }
}
