import { redirect } from "next/navigation";

// Only the site owner signs in, so there is no public sign-up.
export default function SignUp() {
  redirect("/sign-in");
}
