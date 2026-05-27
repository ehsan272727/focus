"use client";

import { signOut } from "next-auth/react";
import { useSession } from "next-auth/react";

export default function Profile() {
  const { data: session } = useSession();

  async function handleSignOut() {
    await signOut({ redirectTo: "/" });
  }

  return (
    <div className="w-fit mx-auto flex flex-col gap-3 justify-center px-4 py-2 rounded-md bg-gray-200">
      <div>
        <div>Signed in as</div>
        <div>{session?.user?.name}</div>
      </div>
      <button
        onClick={handleSignOut}
        className="p-2 rounded-md text-white bg-red-400 cursor-pointer"
      >
        Sign out
      </button>
    </div>
  );
}
