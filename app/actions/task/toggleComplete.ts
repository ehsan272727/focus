"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

interface Props {
  taskId: number;
  completed: boolean;
  completedAt?: Date | null;
  path?: string;
}

export const toggleTaskComplete = async ({
  taskId,
  completed,
  completedAt,
  path,
}: Props) => {
  await prisma.task.update({
    where: { id: taskId },
    data: { completed, completedAt },
  });

  if (path) {
    revalidatePath(path);
  }
};
