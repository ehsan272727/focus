"use server";

import { prisma } from "@/lib/prisma";

function getStartOfWeek() {
  const startOfWeek = new Date();
  startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
  startOfWeek.setHours(0, 0, 0, 0);
  return startOfWeek;
}

function getEndOfWeek() {
  const startOfWeek = getStartOfWeek();

  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  endOfWeek.setHours(23, 59, 59, 999);

  return endOfWeek;
}

export async function getTodayHabits(userId: string) {
  const todayWeekday = new Date().getDay();
  const startOfWeek = getStartOfWeek();
  const endOfWeek = getEndOfWeek();

  return await prisma.habit.findMany({
    where: {
      userId,
      OR: [
        { frequency: "DAILY" },
        {
          frequency: "WEEKLY",
          OR: [
            {
              logs: {
                none: {
                  date: {
                    gte: startOfWeek,
                    lt: endOfWeek,
                  },
                },
              },
            },
            {
              logs: {
                some: {
                  date: {
                    gte: startOfWeek,
                    lt: endOfWeek,
                  },
                  completed: false,
                },
              },
            },
          ],
        },
        {
          frequency: "CUSTOM",
          days: {
            has: todayWeekday,
          },
        },
      ],
    },
    include: {
      logs: true,
    },
  });
}
