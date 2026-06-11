"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { Frequency, Habit } from "@/prisma/generated/client";

interface FormInputs {
  name: string;
  frequency: Frequency;
  details?: string | undefined;
  days?: number[] | undefined;
}

export async function updateHabit(prevData: Habit, newData: FormInputs) {
  await prisma.habit.update({
    where: { id: prevData.id },
    data: { ...newData },
  });

  revalidatePath("/habits");
}
