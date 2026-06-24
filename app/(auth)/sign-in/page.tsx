"use client";
import { GithubButton, GoogleButton } from "@/components";
import Link from "next/link";
import { useState } from "react";
import { signInHandler } from "@/app/actions/auth";

export default function SignIn() {
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true);
    const result: string | null = await signInHandler(formData);
    setIsSubmitting(false);

    setError(result);
  }

  return (
    <div className="flex justify-center items-center">
      <div className="p-3 flex flex-col items-center gap-4 rounded-md border border-gray-400">
        <GoogleButton />
        <GithubButton />
        <form action={handleSubmit}>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                onChange={() => setError(null)}
                className="px-2 py-1 border border-gray-600 rounded-md"
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="email">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                required
                onChange={() => setError(null)}
                className="px-2 py-1 border border-gray-600 rounded-md"
              />
            </div>
            <button
              disabled={isSubmitting}
              className="py-2 text-white opacity-70 rounded-md bg-sky-600"
            >
              Sign in
            </button>
            {error && (
              <div className="self-center font-medium text-sm text-red-600">
                {error}
              </div>
            )}
          </div>
        </form>
        <div>
          Don&apos;t have an account?{" "}
          <Link href="/sign-up" className="underline">
            sign up
          </Link>
        </div>
      </div>
    </div>
  );
}
