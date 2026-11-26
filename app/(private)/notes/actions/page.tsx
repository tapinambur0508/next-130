import { redirect } from "next/navigation";

function NoteActions() {
  redirect("/notes/filters/all");
  return null;
}

export default NoteActions;
