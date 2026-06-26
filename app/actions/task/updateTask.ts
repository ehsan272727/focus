"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { Task } from "@/prisma/generated/client";
import { TaskUpdateInput } from "@/prisma/generated/models";

interface Props {
  task: Task;
  newData: TaskUpdateInput;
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
