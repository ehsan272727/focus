import { signInHandler } from "./signInHandler";

export function GithubButton() {
  return (
    <button
      onClick={signInHandler}
      className="w-full py-2  roun ded-md bg-gray-100"
    >
      Continue with GitHub
    </button>
  );
}
