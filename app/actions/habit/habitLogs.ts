"use server";

import { prisma } from "@/lib/prisma";
import { Habit, HabitLog } from "@/prisma/generated/client";
import { revalidatePath } from "next/cache";

function isSameDay(d1: Date, d2: Date) {
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() == d2.getDate()
  );
}

export async function getHabitLogs(habit: Habit) {
  const habitId = habit.id;
  let logs = await prisma.habitLog.findMany({
    where: { habitId },
  });
  const lastLog = logs.length > 0 ? logs[logs.length - 1] : false;
  if (habit.frequency === "DAILY") {
    if (!lastLog || !isSameDay(lastLog.date, new Date())) {
      await prisma.habitLog.create({
        data: {
          habitId,
        },
      });
      logs = await prisma.habitLog.findMany({
        where: { habitId },
      });
    }
  }
  return logs;
}

export async function toggleHabitLog(log: HabitLog) {
  await prisma.habitLog.update({
    where: { id: log.id },
    data: {
      completed: !log.completed,
    },
  });

  revalidatePath("/habits");
}
