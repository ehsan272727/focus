"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { Task } from "@/prisma/generated/client";

interface Data {
  title: string;
  description?: string;
  dueDate: Date | null;
}

export async function updateTask(task: Task, newData: Data) {
  await prisma.task.update({
    where: { id: task.id },
    data: { ...task, ...newData },
  });

  revalidatePath("/tasks");
}
