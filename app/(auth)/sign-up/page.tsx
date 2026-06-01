"use client";
import Link from "next/link";
import { signUpHandler } from "./action";
import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { redirect } from "next/navigation";

interface errorType {
  name?: { errors: string[] };
  email?: { errors: string[] };
  password?: { errors: string[] };
  confirmPassword?: { errors: string[] };
}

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

function getPasswordChecks(password: string = "") {
  return {
    length: password.length >= 8,
    hasLetter: /[A-Za-z]/.test(password),
    hasNumber: /\d/.test(password),
  };
}

export default function SignUp() {
  const [error, setError] = useState<errorType | string | null | undefined>(
    null,
  );

  const {
    register,
    handleSubmit,
    formState: { errors: clientErrors, isSubmitting },
    watch,
  } = useForm<Inputs>({
    resolver: zodResolver(schema),
  });

  const passChecks = getPasswordChecks(watch("password"));

  async function submit(data: Inputs) {
    console.log(data);
    const result: errorType | string | null | undefined =
      await signUpHandler(data);
    if (!result) {
      redirect("/");
    }
    setError(result);
  }

  return (
    <div className="flex justify-center items-center">
      <div className="px-5 py-3 flex flex-col items-center gap-4 rounded-md border border-gray-400">
        <form onSubmit={handleSubmit(submit)}>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col">
              <label htmlFor="name">Name</label>
              <input
                {...register("name")}
                className="px-2 py-1 border border-gray-600 rounded-md"
              />
              {clientErrors.name && (
                <div className="mt-1 text-sm text-red-500">
                  This field is required
                </div>
              )}
            </div>
            <div className="flex flex-col">
              <label htmlFor="email">Email</label>
              <input
                {...register("email")}
                className="px-2 py-1 border border-gray-600 rounded-md"
              />
              {clientErrors.email && (
                <div className="mt-1 text-sm text-red-500">
                  Enter a valid email
                </div>
              )}
            </div>
            <div className="flex flex-col">
              <label htmlFor="password">Password</label>
              <input
                {...register("password")}
                className="px-2 py-1 border border-gray-600 rounded-md"
              />
              {
                <ul className="mt-2 text-sm">
                  <li
                    className={
                      passChecks.length ? "text-blue-600" : "text-gray-800"
                    }
                  >
                    At least 8 characters
                  </li>
                  <li
                    className={
                      passChecks.hasLetter ? "text-blue-600" : "text-gray-800"
                    }
                  >
                    Contains a letter
                  </li>
                  <li
                    className={
                      passChecks.hasNumber ? "text-blue-600" : "text-gray-800"
                    }
                  >
                    Contains a number
                  </li>
                </ul>
              }
            </div>
            <div className="flex flex-col">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                {...register("confirmPassword")}
                className="px-2 py-1 border border-gray-600 rounded-md"
              />
              {clientErrors.confirmPassword && (
                <div className="mt-1 text-sm text-red-500">
                  Passwords do not match
                </div>
              )}
            </div>
            <button className="py-2 text-white rounded-md bg-sky-600">
              Sign up
            </button>
            {typeof error === "string" && (
              <div className="self-center font-medium text-sm text-red-600">
                {error}
              </div>
            )}
          </div>
        </form>
        <div>
          Already have an account?{" "}
          <Link href="/sign-in" className="underline">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
