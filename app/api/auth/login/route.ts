import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

import { parseCookie } from "cookie";

import { API, type ApiError } from "../../api";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { data, headers } = await API.post("/auth/login", body, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    const setCookie = headers["set-cookie"];

    const cookieStore = await cookies();

    if (setCookie !== undefined) {
      for (const cookieString of setCookie) {
        const parsed = parseCookie(cookieString);

        const options = {
          expires: parsed.Expires ? new Date(parsed.Expires) : undefined,
          maxAge: parsed["Max-Age"]
            ? Number.parseInt(parsed["Max-Age"])
            : undefined,
          path: parsed["Path"],
        };

        if (parsed.accessToken !== undefined) {
          cookieStore.set("accessToken", parsed.accessToken, options);
        }

        if (parsed.refreshToken !== undefined) {
          cookieStore.set("refreshToken", parsed.refreshToken, options);
        }
      }
    }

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
