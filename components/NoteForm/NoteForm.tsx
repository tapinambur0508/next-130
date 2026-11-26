"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { createNote } from "@/services/note";

import { useDraftStore } from "@/stores/noteStore";

import type { Tag } from "@/types/tag";

interface NoteFormProps {
  tags: Tag[];
}

const fieldClassName =
  "w-full rounded-md border border-neutral-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-neutral-500 dark:border-neutral-700";

const buttonClassName =
  "rounded-md border border-neutral-300 px-3 py-1.5 text-sm transition-colors hover:bg-neutral-100 disabled:opacity-50 dark:border-neutral-700 dark:hover:bg-neutral-900";

function NoteForm({ tags }: NoteFormProps) {
  const router = useRouter();

  const { draft, setDraft, clearDraft } = useDraftStore();

  const createNoteM = useMutation({
    mutationFn: createNote,
    onSuccess: (note) => {
      clearDraft();
      router.push(`/notes/${note.id}`);
    },
    onError: (error) => {
      console.error(error);
    },
  });

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;

    setDraft({ ...draft, [name]: value });
  };

  const handleSubmit = (formData: FormData) => {
    const title = formData.get("title") as string;
    const content = formData.get("content") as string;
    const tag = formData.get("tag") as string;

    createNoteM.mutate({ title, content, tag });
  };

  const handleCancel = () => {
    router.push("/notes/filters/all");
  };

  return (
    <form action={handleSubmit} className="mt-6 space-y-4">
      <div>
        <label htmlFor="title" className="mb-1.5 block text-sm font-medium">
          Title
        </label>
        <input
          id="title"
          name="title"
          placeholder="Title"
          className={fieldClassName}
          defaultValue={draft.title}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor="content" className="mb-1.5 block text-sm font-medium">
          Content
        </label>
        <textarea
          id="content"
          name="content"
          placeholder="Content"
          rows={8}
          className={`${fieldClassName} min-h-40`}
          defaultValue={draft.content}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor="tag" className="mb-1.5 block text-sm font-medium">
          Tag
        </label>
        <select
          id="tag"
          name="tag"
          className={fieldClassName}
          defaultValue={draft.tag}
          onChange={handleChange}
        >
          {tags.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="submit"
          disabled={createNoteM.isPending}
          className="rounded-md bg-foreground px-3 py-1.5 text-sm text-background disabled:opacity-50"
        >
          Submit
        </button>
        <button
          type="button"
          onClick={handleCancel}
          className={buttonClassName}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default NoteForm;
