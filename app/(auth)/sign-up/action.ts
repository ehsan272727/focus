"use server";

import bcrypt from "bcrypt";
import { prisma } from "@/lib/prisma";

import { z } from "zod";
import { signIn } from "@/lib/auth";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

type Inputs = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const schema = z
  .object({
    name: z.string().min(1),
    email: z.email({ error: "Email is required in the correct format" }),
    password: z
      .string()
      .min(8, "must be at least 8 characters")
      .regex(/[A-Za-z]/, "must contain at least one letter")
      .regex(/\d/, "must contain at least one number"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Passwords don't match",
    path: ["confirmPassword"],
  });

export async function signUpHandler(data: Inputs) {
  const { name, email, password, confirmPassword } = data;

  const validatedFields = schema.safeParse({
    name,
    email,
    password,
    confirmPassword,
  });

  if (!validatedFields.success) {
    return z.treeifyError(validatedFields.error).properties;
  }

  const hashedPass = await bcrypt.hash(password, 10);
  try {
    await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPass,
      },
    });
  } catch (error: any) {
    if (error.code === "P2002") {
      return "Email already exists";
    }
    return "Unknown Error happened";
  }

  try {
    await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });
  } catch (error) {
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
