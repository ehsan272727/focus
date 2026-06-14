"use server";

import { prisma } from "@/lib/prisma";
import { Habit, HabitLog } from "@/prisma/generated/client";
import { revalidatePath } from "next/cache";

function isSameDay(date: Date) {
  const now = new Date();

  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() == now.getDate()
  );
}

function isSameWeek(date: Date) {
  const now = new Date();

  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  startOfWeek.setHours(0, 0, 0, 0);

  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  endOfWeek.setHours(23, 59, 59, 999);

  const dateToCheck = new Date(date);

  return dateToCheck >= startOfWeek && dateToCheck <= endOfWeek;
}

async function createNowLog(habitId: number) {
  const normalizedDate = new Date();
  normalizedDate.setHours(0, 0, 0, 0);

  await prisma.habitLog.create({
    data: {
      habitId,
      date: normalizedDate,
    },
  });
}

async function getAllLogs(habitId: number) {
  return await prisma.habitLog.findMany({
    where: { habitId },
  });
}

export async function getHabitLogs(habit: Habit) {
  const habitId = habit.id;
  let logs = await getAllLogs(habitId);
  const lastLog = logs.length > 0 ? logs[logs.length - 1] : false;
  if (habit.frequency === "DAILY") {
    if (!lastLog || !isSameDay(lastLog.date)) {
      await createNowLog(habitId);
      logs = await getAllLogs(habitId);
    }
  } else if (habit.frequency === "WEEKLY") {
    if (!lastLog || !isSameWeek(lastLog.date)) {
      await createNowLog(habitId);
      logs = await getAllLogs(habitId);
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
