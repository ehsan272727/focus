"use server";
import { signIn } from "@/lib/auth";

export async function signInHandler() {
  await signIn("github", { redirectTo: "/" });
}
