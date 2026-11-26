import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { NoteCreatePayload } from "@/types/note";

interface NoteDraftStore {
  draft: NoteCreatePayload;
  setDraft: (note: NoteCreatePayload) => void;
  clearDraft: () => void;
}

const INITIAL_DRAFT: NoteCreatePayload = {
  title: "",
  content: "",
  tag: "",
};

export const useDraftStore = create<NoteDraftStore>()(
  persist(
    (set) => ({
      draft: INITIAL_DRAFT,
      setDraft: (note) => set({ draft: note }),
      clearDraft: () => set({ draft: INITIAL_DRAFT }),
    }),
    {
      name: "draft-store",
    },
  ),
);
