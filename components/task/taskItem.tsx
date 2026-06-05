"use client";

import { Task } from "@/prisma/generated/client";
import { Check, Pencil } from "lucide-react";
import { toggleTaskComplete } from "./toggleComplete";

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
  openEditForm: (task: Task) => void;
}

export function TaskItem({ task, openEditForm }: Props) {
  const formatTime = (date: Date) => {
    return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
  };

  const toggleComplete = () => {
    toggleTaskComplete(task);
  };

  return (
    <div className="flex justify-between items-center gap-2 ">
      <button
        onClick={toggleComplete}
        className={`self-start flex justify-center items-center mt-1 w-6 h-6 md:w-7 md:h-7 border border-gray-400 rounded-full ${task.completed ? "bg-green-700" : ""}`}
      >
        {task.completed && <Check size={20} color="#ffffff" />}
      </button>
      <div className="flex-1 flex flex-col gap-1">
        <div className={`font-bold ${task.completed ? "line-through" : ""}`}>
          {task.title}
        </div>
        {task.description && (
          <p className="text-sm text-gray-600">{task.description}</p>
        )}
        {task.dueDate && !task.completed && (
          <div className="text-sm text-gray-600">
            {formatTime(task.dueDate)}
          </div>
        )}
        {task.completed && task.completedAt && (
          <div className="flex flex-col text-gray-600">
            <div className="text-xs">completed at</div>
            <div className="text-xs md:text-md">
              {formatTime(task.completedAt)}
            </div>
          </div>
        )}
      </div>
      <button
        onClick={() => openEditForm(task)}
        className="ml-auto cursor-pointer"
      >
        <Pencil size={20} />
      </button>
    </div>
  );
}
