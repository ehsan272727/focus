"use server";

import { signIn } from "@/lib/auth";
import { AuthError } from "next-auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function signInHandler(formData: FormData) {
  try {
    await signIn("credentials", {
      ...Object.fromEntries(formData),
      redirect: false,
    });
  } catch (error) {
    // ✅ THIS is the correct way to handle it
    if (error instanceof AuthError) {
      if (error.type === "CredentialsSignin") {
        return "Invalid email or password";
      }
    } else {
      return "Unknown Error";
    }
  }

  revalidatePath("/");
  redirect("/");
}
