"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { Habit } from "@/prisma/generated/client";
import { HabitCreateInput } from "@/prisma/generated/models";

export async function addHabit(habit: Habit) {
  const userId = (await auth())?.user?.id;
  const data: HabitCreateInput = {
    name: habit.name,
    details: habit.details,
    frequency: habit.frequency,
    days: habit.days,
    createdAt: habit.createdAt,
    user: {
      connect: { id: userId },
    },
  };

  await prisma.habit.create({
    data,
  });

  revalidatePath("/tasks");
}
