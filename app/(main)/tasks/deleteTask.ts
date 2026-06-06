"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { Task } from "@/prisma/generated/client";

export async function deleteTask(task: Task) {
  await prisma.task.delete({
    where: { id: task.id },
  });

  revalidatePath("/tasks");
}
