import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";

import { getNote } from "@/services/note";

import NoteDetailsClient from "./NoteDetails.client";

import type { Metadata } from "next";

interface NotePageProps {
  params: Promise<{ noteId: string }>;
}

export async function generateMetadata({
  params,
}: NotePageProps): Promise<Metadata> {
  const { noteId } = await params;
  const note = await getNote(noteId);

  return {
    title: note.title,
    description: note.content,
    openGraph: {
      title: note.title,
      description: note.content,
      type: "article",
      images: {
        url: "https://fastly.picsum.photos/id/270/1660/300.jpg?hmac=gAfy1UJ9fqh71_lbah87E6PSvEFf8XVRTq2gTl0Mm44",
        secureUrl:
          "https://fastly.picsum.photos/id/270/1660/300.jpg?hmac=gAfy1UJ9fqh71_lbah87E6PSvEFf8XVRTq2gTl0Mm44",
        type: "image/jpeg",
        width: 1660,
        height: 300,
      },
      url: `http://localhost:3000/notes/${note.id}`,
    },
  };
}

async function NotePage({ params }: NotePageProps) {
  const { noteId } = await params;

  const queryClient = new QueryClient();

  await queryClient.query({
    queryKey: ["note", noteId],
    queryFn: () => getNote(noteId),
  });

  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-10">
      <h1 className="text-sm font-medium text-neutral-500">Note {noteId}</h1>

      <HydrationBoundary state={dehydrate(queryClient)}>
        <NoteDetailsClient />
      </HydrationBoundary>
    </div>
  );
}

export default NotePage;
