"use server";

import { prisma } from "@/lib/prisma";
import { Task } from "@/prisma/generated/client";
import { TaskUpdateInput } from "@/prisma/generated/models";

interface Props {
  task: Task;
  newData: TaskUpdateInput;
}

export async function updateTask({ task, newData }: Props) {
  const updatedTask = await prisma.task.update({
    where: { id: task.id },
    data: newData,
  });
  return updatedTask;
}
