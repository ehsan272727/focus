"use server";

import { Task } from "@/prisma/generated/client";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export const toggleTaskComplete = async (task: Task, path?: string) => {
  "use server";

  const completedAt = task.completed ? null : new Date();

  await prisma.task.update({
    where: { id: task.id },
    data: { ...task, completedAt, completed: !task.completed },
  });

  if (path) {
    revalidatePath(path);
  }
};
