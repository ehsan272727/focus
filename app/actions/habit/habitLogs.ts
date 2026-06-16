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

function getStartOfWeek(date = new Date()) {
  const startOfWeek = new Date(date);
  startOfWeek.setDate(date.getDate() - date.getDay());
  startOfWeek.setHours(0, 0, 0, 0);
  return startOfWeek;
}

function isSameWeek(date: Date) {
  const startOfWeek = getStartOfWeek();

  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);
  endOfWeek.setHours(23, 59, 59, 999);

  const dateToCheck = new Date(date);

  return dateToCheck >= startOfWeek && dateToCheck <= endOfWeek;
}

async function createNowLog(habit: Habit) {
  const normalizedDate = new Date();
  normalizedDate.setHours(0, 0, 0, 0);

  await prisma.habitLog.create({
    data: {
      habitId: habit.id,
      date: normalizedDate,
    },
  });
}

function getNormalizedWeekDays(): Date[] {
  const current = new Date();
  const dayOfWeek = current.getDay();
  // Adjust so Monday is index 0, Sunday is index 6
  const distanceToMonday = -dayOfWeek;

  const monday = new Date(current);
  monday.setDate(current.getDate() + distanceToMonday);

  return Array.from({ length: 7 }, (_, i) => {
    const day = new Date(monday);
    day.setDate(monday.getDate() + i);
    day.setHours(0, 0, 0, 0); // Normalize to UTC midnight for DB consistency
    return day;
  });
}

export async function getOrCreateWeeklyLogs(habit: Habit) {
  const { id: habitId } = habit;
  const weekDays = getNormalizedWeekDays();
  const startOfWeek = weekDays[0];
  const endOfWeek = weekDays[6];

  // 1. Fetch existing logs for this week
  const existingLogs = await prisma.habitLog.findMany({
    where: {
      habitId: habitId,
      date: {
        gte: startOfWeek,
        lte: endOfWeek,
      },
    },
  });

  // 2. Identify which days are missing logs
  const existingTimestamps = new Set(
    existingLogs.map((log) => log.date.getTime()),
  );

  const missingDates = weekDays.filter((day) => {
    const dayNumber = day.getDay(); // Returns 0 for Sunday, 1 for Monday, etc.

    // Condition A: Is this day one of the target days?
    const isTargetDay = habit.days.includes(dayNumber);

    // Condition B: Is there a missing log for this day?
    const isMissingLog = !existingTimestamps.has(day.getTime());

    return isTargetDay && isMissingLog;
  });

  // 3. If there are missing logs, create them using a transaction
  if (missingDates.length > 0) {
    const dataToInsert = missingDates.map((date) => ({
      habitId: habitId,
      date: date,
      completed: false, // Default state
    }));

    await prisma.habitLog.createMany({
      data: dataToInsert,
      skipDuplicates: true, // Safeguard against race conditions
    });

    // Fetch the full list again now that it's complete
    return await prisma.habitLog.findMany({
      where: {
        habitId: habitId,
        date: { gte: startOfWeek, lte: endOfWeek },
      },
      orderBy: { date: "asc" },
    });
  }

  // If nothing was missing, just return the sorted logs
  return existingLogs.sort((a, b) => a.date.getTime() - b.date.getTime());
}

async function getAllLogs(habitId: number) {
  return await prisma.habitLog.findMany({
    where: { habitId },
  });
}

// Main Function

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
  } else if (habit.frequency === "CUSTOM") {
    logs = await getOrCreateWeeklyLogs(habit);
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
