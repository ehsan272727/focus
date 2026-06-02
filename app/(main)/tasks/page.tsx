import { TaskItem } from "@/components/task/taskItem";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Plus } from "lucide-react";
import Link from "next/link";

export default async function Tasks() {
  const session = await auth();
  let tasks = null;
  if (session) {
    tasks = await prisma.task.findMany({
      where: {
        userId: session?.user?.id,
      },
    });
  }

  return (
    <div>
      <div className="flex gap-2 justify-between items-baseline">
        <h1 className="mb-3 p-1 border-gray-400 font-bold">Tasks</h1>
        <button className="flex items-center justify-between px-2 py-1 text-white font-bold rounded-md bg-purple-700">
          <span>New</span>
          <Plus size={22} />
        </button>
      </div>
      {!session && (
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
      )}
      <div>
        <ol>
          {tasks &&
            tasks.map((task) => {
              return (
                <li key={task.id}>
                  <TaskItem task={task} />
                </li>
              );
            })}
        </ol>
      </div>
    </div>
  );
}
