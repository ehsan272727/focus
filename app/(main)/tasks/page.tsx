import { TaskItem } from "@/components/task/taskItem";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function Tasks() {
  const session = await auth();
  const tasks = await prisma.task.findMany({
    where: {
      userId: session?.user?.id,
    },
  });

  return (
    <div>
      <h1 className="font-bold mb-3">Tasks</h1>
      {!session && (
        <div>
          <Link href="/sign-in">Sign in</Link>
          OR
          <Link href="/sign-up">Sign up</Link>
          to continue
        </div>
      )}
      <div>
        <ol>
          {tasks.map((task) => {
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
