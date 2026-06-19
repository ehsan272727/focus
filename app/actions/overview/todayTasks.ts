"use server";

import { prisma } from "@/lib/prisma";

interface Props {
  userId: string;
  startOfToday: Date;
  endOfToday: Date;
}

export async function getTodayTasks({
  userId,
  startOfToday,
  endOfToday,
}: Props) {
  return await prisma.task.findMany({
    where: {
      userId,
      dueDate: {
        gte: startOfToday,
        lte: endOfToday,
      },
    },
    orderBy: {
      createdAt: "asc",
    },
  });
}
