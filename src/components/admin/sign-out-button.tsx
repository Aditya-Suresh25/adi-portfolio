import { signOut } from "@/auth";

export function SignOutButton() {
  return <form action={async () => { "use server"; await signOut({ redirectTo: "/admin/login" }); }}><button className="text-button" type="submit">Sign out</button></form>;
}
