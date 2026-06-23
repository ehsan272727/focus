import { githubSignIn } from "@/app/actions/auth";
import GitHubIcon from "@mui/icons-material/GitHub";

export function GithubButton() {
  return (
    <button
      onClick={githubSignIn}
      className="flex justify-center items-center gap-2 px-2.5 py-2 rounded-md bg-gray-100"
    >
      <GitHubIcon />
      <span>Continue with GitHub</span>
    </button>
  );
}
