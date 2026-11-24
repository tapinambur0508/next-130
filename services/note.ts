import axios from "axios";

import type { Note } from "@/types/note";

const NOTES: Note[] = [
  {
    id: "1",
    title: "Title 1",
    content: "Content 1",
    category: {
      id: "1",
      name: "Work",
    },
    createdAt: new Date().toLocaleString(),
  },
  {
    id: "2",
    title: "Title 2",
    content: "Content 2",
    category: {
      id: "1",
      name: "Work",
    },
    createdAt: new Date().toLocaleString(),
  },
];

const API = axios.create({
  baseURL: "https://next-v1-notes-api.goit.study",
});

export async function getNotes(
  categoryId?: string,
): Promise<{ notes: Note[]; total: number }> {
  const { data } = await API.get<{ notes: Note[]; total: number }>("/notes", {
    params: {
      categoryId,
    },
  });
  return data;
}

export async function getNote(id: Note["id"]): Promise<Note> {
  // const { data } = await API.get<Note>(`/notes/${id}`);
  // return data;
  return new Promise((resolve, reject) => {
    const note = NOTES.find((note) => note.id === id);

    if (note === undefined) {
      return reject(new Error("Note not found"));
    }

    return resolve(note);
  });
}
