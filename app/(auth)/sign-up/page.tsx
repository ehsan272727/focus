import Link from "next/link";
import bcrypt from "bcrypt";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export default function SignUp() {
  async function signUpHandler(formData: FormData) {
    "use server";

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const hashedPass = await bcrypt.hash(password, 10);
    try {
      await prisma.user.create({
        data: {
          name,
          email,
          password: hashedPass,
        },
      });
    } catch (error) {
      if (error.code === "P2002") {
        throw new Error("Email already exists");
      }

      throw error;
    }
    redirect("/");
  }

  return (
    <div className="flex justify-center items-center">
      <div className="p-3 flex flex-col items-center gap-4 rounded-md border border-gray-400">
        <form action={signUpHandler}>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col">
              <label htmlFor="name">Name</label>
              <input
                type="name"
                id="name"
                name="name"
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
                id="password"
                name="password"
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
