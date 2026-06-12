"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";

interface Data {
  title: string;
  description?: string;
  dueDate: Date | null;
}

export async function addTask(inputData: Data) {
  const userId = (await auth())?.user?.id;
  const { title, description, dueDate } = inputData;

  await prisma.task.create({
    data: {
      title,
      description,
      dueDate,
      user: {
        connect: { id: userId },
      },
    },
  });

  revalidatePath("/tasks");
}
