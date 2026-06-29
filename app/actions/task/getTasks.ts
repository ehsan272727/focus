"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Task } from "@/prisma/generated/client";

export async function getTasks(): Promise<Task[]> {
  const session = await auth();

  if (!session?.user?.id) {
    return [];
  }

  return await prisma.task.findMany({
    where: {
      userId: session.user.id,
    },
    orderBy: {
      dueDate: "asc",
    },
  });
}
