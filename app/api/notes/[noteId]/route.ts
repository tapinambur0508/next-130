import { NextRequest, NextResponse } from "next/server";

import { API, type ApiError } from "../../api";

import type { Note } from "@/types/note";

interface NoteProps {
  params: Promise<{ noteId: string }>;
}

export async function GET(_request: NextRequest, { params }: NoteProps) {
  try {
    const { noteId } = await params;
    const { data } = await API.get<Note>(`/notes/${noteId}`);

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
