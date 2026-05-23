import { Task } from "@/prisma/generated/client";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { Check } from "lucide-react";

const MONTHS = [
  "January",
  "Februrary",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

interface Props {
  task: Task;
}

export function TaskItem({ task }: Props) {
  const formatTime = (date: Date) => {
    return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
  };

  const toggleComplete = async () => {
    "use server";

    await prisma.task.update({
      where: { id: task.id },
      data: { ...task, completed: !task.completed },
    });

    revalidatePath("/tasks");
  };

  return (
    <div className="flex gap-2 items-center">
      <button
        onClick={toggleComplete}
        className={`self-start flex justify-center items-center mt-1 w-6 h-6 md:w-7 md:h-7 border border-gray-400 rounded-full ${task.completed ? "bg-green-700" : ""}`}
      >
        {task.completed && <Check size={20} color="#ffffff" />}
      </button>
      <div
        className={`flex flex-col gap-1 ${task.completed ? "line-through" : ""}`}
      >
        <div className="font-bold">{task.title}</div>
        {task.dueDate && (
          <div className="text-sm text-gray-600">
            {formatTime(task.dueDate)}
          </div>
        )}
      </div>
    </div>
  );
}
