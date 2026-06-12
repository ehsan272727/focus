"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { Habit } from "@/prisma/generated/client";

export async function deleteHabit(habit: Habit) {
  await prisma.habit.delete({
    where: { id: habit.id },
  });

  revalidatePath("/tasks");
}
