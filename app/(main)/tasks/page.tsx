import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { TasksClient } from "./taskClient";
import Link from "next/link";

export default async function Tasks() {
  const session = await auth();

  let tasks = null;
  if (session) {
    tasks = await prisma.task.findMany({
      where: {
        userId: session?.user?.id,
      },
      orderBy: {
        dueDate: "desc",
      },
    });
  }

  if (session) {
    return <TasksClient tasks={tasks} />;
  }
  return (
    <div>
      <Link href="/sign-in" className="font-bold text-blue-900">
        Sign in
      </Link>{" "}
      or{" "}
      <Link href="/sign-up" className="font-bold text-blue-900">
        Sign up
      </Link>{" "}
      to create and view tasks
    </div>
  );
}
