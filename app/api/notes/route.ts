import { NextRequest, NextResponse } from "next/server";

import { API, type ApiError } from "../api";

import type { Note } from "@/types/note";

// GET /api/nots?tag=...
export async function GET(request: NextRequest) {
  try {
    const tag = request.nextUrl.searchParams.get("tag");

    const { data } = await API.get<Note[]>("/notes", {
      params: {
        tag,
      },
    });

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

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { data } = await API.post<Note>("/notes", body, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return NextResponse.json(data, { status: 201 });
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
