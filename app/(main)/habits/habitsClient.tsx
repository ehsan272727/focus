import { Habit } from "@/prisma/generated/client";
import { Plus } from "lucide-react";

interface Props {
  habits: Habit[] | null;
}

export function HabitsClient({ habits }: Props) {
  return (
    <div>
      <div className="flex gap-2 justify-between items-baseline">
        <h1 className="mb-3 p-1 border-gray-400 font-bold text-2xl md:text-3xl">
          Habits
        </h1>
        <button className="flex items-center justify-between px-2 py-1 text-white font-bold rounded-md bg-primary">
          <span>New</span>
          <Plus size={22} />
        </button>
      </div>
    </div>
  );
}
