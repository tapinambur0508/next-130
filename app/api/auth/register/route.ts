import { NextRequest, NextResponse } from "next/server";

import { API, type ApiError } from "../../api";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { data } = await API.post("/auth/register", body, {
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
