"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { Habit } from "@/prisma/generated/client";
import { HabitUpdateInput } from "@/prisma/generated/models";

export async function updateHabit(prevData: Habit, newData: HabitUpdateInput) {
  const { id, userId, ...data } = prevData;
  await prisma.task.update({
    where: { id: prevData.id },
    data: { ...data, ...newData },
  });

  revalidatePath("/habits");
}
