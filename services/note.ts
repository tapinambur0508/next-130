import axios from "axios";

import type { Note, NoteCreatePayload } from "@/types/note";

const API = axios.create({
  baseURL: "https://api.haponov.pp.ua/",
  headers: {
    Authorization: "Bearer 123456789",
  },
});

export async function getNotes(
  tag?: string,
): Promise<{ notes: Note[]; total: number }> {
  const { data } = await API.get<{ notes: Note[]; total: number }>("/notes", {
    params: {
      tag,
    },
  });
  return data;
}

export async function getNote(id: Note["id"]): Promise<Note> {
  const { data } = await API.get<Note>(`/notes/${id}`);
  return data;
}

export async function createNote(payload: NoteCreatePayload): Promise<Note> {
  const { data } = await API.post<Note>("/notes", payload, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  return data;
}
