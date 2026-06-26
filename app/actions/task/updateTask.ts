"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { Prisma, Task } from "@/prisma/generated/client";

interface Props {
  task: Task;
  newData: Prisma.TaskUpdateInput;
  path?: string;
}

export async function updateTask({ task, newData, path }: Props) {
  await prisma.task.update({
    where: { id: task.id },
    data: newData,
  });

  if (path) {
    revalidatePath(path);
  }
}
