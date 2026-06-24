import { googleSignIn } from "@/app/actions/auth";
import { GoogleIcon } from "@/public/icons";

export function GoogleButton() {
  return (
    <button
      onClick={googleSignIn}
      className="flex justify-center items-center gap-3 px-4 py-2.5 rounded-full bg-gray-100 cursor-pointer"
    >
      <GoogleIcon className="w-5 h-5" />
      <span>Continue with Google</span>
    </button>
  );
}
