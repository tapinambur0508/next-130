import { getTags } from "@/services/tag";

import NoteForm from "@/components/NoteForm/NoteForm";

async function CreateNote() {
  const tags = await getTags();

  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Create note</h1>

      <NoteForm tags={tags} />
    </div>
  );
}

export default CreateNote;
