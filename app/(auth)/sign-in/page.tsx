"use client";

import { GithubButton } from "@/components";
import Link from "next/link";

export default function SignIn() {
  function signIn() {}

  return (
    <div className="flex justify-center items-center">
      <div className="p-3 flex flex-col items-center gap-4 rounded-md border border-gray-400">
        <GithubButton />
        <form onSubmit={signIn}>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                className="px-2 py-1 border border-gray-600 rounded-md"
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="email">Password</label>
              <input
                type="password"
                id="password"
                className="px-2 py-1 border border-gray-600 rounded-md"
              />
            </div>
            <button className="py-2 text-white rounded-md bg-sky-600">
              Sign in
            </button>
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
