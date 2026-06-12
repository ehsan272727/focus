"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { HabitCreateInput } from "@/prisma/generated/models";
import { FormInputs } from "@/components/habit";
import { Frequency } from "@/prisma/generated/enums";

export async function addHabit(habit: FormInputs) {
  const userId = (await auth())?.user?.id;
  const data: HabitCreateInput = {
    name: habit.name,
    details: habit.details,
    frequency: habit.frequency as Frequency,
    days: habit.days,
    user: {
      connect: { id: userId },
    },
  };

  await prisma.habit.create({
    data,
  });

  revalidatePath("/tasks");
}
