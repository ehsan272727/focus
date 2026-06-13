import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { HabitsClient } from "./habitsClient";

export default async function Habits() {
  const session = await auth();

  let habits = null;
  if (session) {
    habits = await prisma.habit.findMany({
      where: {
        userId: session?.user?.id,
      },
      orderBy: { createdAt: "desc" },
    });
  }

  return <HabitsClient habits={habits} />;
}
