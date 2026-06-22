import { githubSignIn } from "@/app/actions/auth";

export function GithubButton() {
  return (
    <button
      onClick={githubSignIn}
      className="w-full py-2 rounded-md bg-gray-100"
    >
      Continue with GitHub
    </button>
  );
}
