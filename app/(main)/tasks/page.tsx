import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { TasksClient } from "./taskClient";
import { Task } from "@/prisma/generated/client";

export default async function Tasks() {
  const session = await auth();

  let tasks: Task[] = [];
  if (session) {
    tasks = await prisma.task.findMany({
      where: {
        userId: session?.user?.id,
      },
      orderBy: {
        dueDate: "asc",
      },
    });
  }

  if (session) {
    return <TasksClient tasks={tasks} />;
  }
}
