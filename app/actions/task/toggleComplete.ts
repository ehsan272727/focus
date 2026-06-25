"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export const toggleTaskComplete = async (
  taskId: number,
  taskCompleted: boolean,
  path?: string,
) => {
  const completedAt = taskCompleted ? new Date() : null;

  await prisma.task.update({
    where: { id: taskId },
    data: { completedAt, completed: taskCompleted },
  });

  if (path) {
    revalidatePath(path);
  }
};
