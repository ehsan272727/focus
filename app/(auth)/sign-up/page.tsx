"use client";
import Link from "next/link";
import { errorType, signUpHandler } from "./action";
import { useState } from "react";

export default function SignUp() {
  const [error, setError] = useState<errorType | string | null>(null);

  async function handleSubmit(formData: FormData) {
    const result: errorType | string | null = await signUpHandler(formData);

    setError(result);
  }

  return (
    <div className="flex justify-center items-center">
      <div className="p-3 flex flex-col items-center gap-4 rounded-md border border-gray-400">
        <form action={handleSubmit}>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col">
              <label htmlFor="name">Name</label>
              <input
                type="name"
                id="name"
                name="name"
                required
                className="px-2 py-1 border border-gray-600 rounded-md"
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                className="px-2 py-1 border border-gray-600 rounded-md"
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="email">Password</label>
              <input
                type="password"
                id="confirmpassword"
                name="password"
                className="px-2 py-1 border border-gray-600 rounded-md"
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="email">Confirm Password</label>
              <input
                type="password"
                id="confirmpassword"
                name="confirmpassword"
                className="px-2 py-1 border border-gray-600 rounded-md"
              />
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
