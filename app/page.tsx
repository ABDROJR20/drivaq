import { redirect } from "next/navigation";

export default function Home() {
  redirect("/driver/auth/sign-up");
}
