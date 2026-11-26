import { Suspense } from "react";

import { getNotes } from "@/services/note";

import NoteList from "@/components/NoteList/NoteList";

interface NoteFiltersProps {
  params: Promise<{ tags: string[] }>;
}

async function NoteFiltersList({ params }: NoteFiltersProps) {
  const { tags } = await params;

  const response = await getNotes(tags[0] === "all" ? undefined : tags[0]);

  return <NoteList notes={response.notes} />;
}

function NoteFilters({ params }: NoteFiltersProps) {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Notes by tag</h1>

      <Suspense
        fallback={
          <p className="mt-6 text-sm text-neutral-500">Notes are loading...</p>
        }
      >
        <NoteFiltersList params={params} />
      </Suspense>
    </div>
  );
}

export default NoteFilters;
