"use server";

import bcrypt from "bcrypt";
import { prisma } from "@/lib/prisma";

import { z } from "zod";

export type errorType =
  | {
      name?: { errors: string[] };
      email?: { errors: string[] };
      password?: { errors: string[] };
      confirmPassword?: { errors: string[] };
    }
  | undefined;

const schema = z
  .object({
    name: z.string().min(1),
    email: z.email({ error: "Email is required in the correct format" }),
    password: z.string({ error: "Password is required" }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Passwords don't match",
    path: ["confirm"],
  });

export async function signUpHandler(formData: FormData) {
  const validatedFields = schema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmpassword"),
  });

  if (!validatedFields.success) {
    return z.treeifyError(validatedFields.error).properties;
  }

  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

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

  return null;
}
