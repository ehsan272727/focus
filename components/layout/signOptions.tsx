import { LogIn, UserPlus } from "lucide-react";
import Link from "next/link";

export function SignOptions() {
  return (
    <div className="flex justify-center">
      <div className="flex flex-col items-center gap-2 p-4 rounded-xl border border-sky-800">
        <Link
          href="/sign-in"
          className="flex gap-2 px-2 py-1 rounded-md bg-sky-600 font-bold text-white"
        >
          <span>Sign in</span>
          <LogIn />
        </Link>
        <span>OR</span>
        <Link
          href="/sign-up"
          className="flex gap-2 px-2 py-1 rounded-md bg-sky-600 font-bold text-white"
        >
          <span>Sign up</span>
          <UserPlus />
        </Link>
      </div>
    </div>
  );
}
