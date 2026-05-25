"use client";

import Link from "next/link";

export default function SignUp() {
  function signIn() {}

  return (
    <div className="flex justify-center items-center">
      <div className="p-3 flex flex-col items-center gap-4 rounded-md border border-gray-400">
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
              Sign up
            </button>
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
