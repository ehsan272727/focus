import { githubSignIn } from "@/app/actions/auth";
import { GitHubIcon } from "@/public/icons";

export function GithubButton() {
  return (
    <button
      onClick={githubSignIn}
      className="flex justify-center items-center gap-3 px-4 py-2.5 border rounded-full cursor-pointer"
    >
      <GitHubIcon className="w-5 h-5" />
      <span>Continue with GitHub</span>
    </button>
  );
}
