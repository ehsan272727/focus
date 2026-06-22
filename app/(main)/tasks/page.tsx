import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { TasksClient } from "./taskClient";

export default async function Tasks() {
  const session = await auth();

  let tasks = null;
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
