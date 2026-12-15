// The old admin is replaced by the editor at /studio. Delete the whole src/app/admin folder.
import { redirect } from "next/navigation";

export default function AdminPage() {
  redirect("/studio");
}
