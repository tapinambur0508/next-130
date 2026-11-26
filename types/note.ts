export interface Note {
  id: string;
  title: string;
  content: string;
  tag: string;
  createdAt: string;
}

export interface NoteCreatePayload {
  title: string;
  content: string;
  tag: string;
}
