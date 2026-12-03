import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

import { parseCookie } from "cookie";

import { API, type ApiError } from "../../api";

// [
//   'accessToken=2a37518ba7e24bb02dcf1167981b4d2f3428c96af791d5842e626a64ddbd0229; Path=/; Max-Age=899; Expires=Thu, 03 Dec 2026 18:00:29 GMT; HttpOnly; SameSite=Lax',
//   'refreshToken=6162ea457f1a0337b17f6638ec67fac3ad7aad3092ba582eb80641b93cbcc240; Path=/; Max-Age=604799; Expires=Thu, 10 Dec 2026 17:45:29 GMT; HttpOnly; SameSite=Lax'
// ]
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { data, headers } = await API.post("/auth/register", body, {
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
