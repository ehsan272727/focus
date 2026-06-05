"use client";

import { TaskFormModal } from "@/components";
import { TaskItem } from "@/components/task/taskItem";
import { Task } from "@/prisma/generated/client";
import { Plus } from "lucide-react";
import { Session } from "next-auth";
import Link from "next/link";
import { useState } from "react";
import { addTask } from "./addTask";
import { updateTask } from "./updateTask";

interface Props {
  tasks: Task[] | null;
  session: Session | null;
}

export function TasksClient({ tasks, session }: Props) {
  const [seletedTask, setSelectedTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpen = () => {
    setIsModalOpen(true);
  };

  const onClose = () => {
    setIsModalOpen(false);
    setSelectedTask(null);
  };

  const handleEditForm = (task: Task) => {
    console.log(task);
    setSelectedTask(task);
    handleOpen();
  };

  return (
    <div>
      <div className="flex gap-2 justify-between items-baseline">
        <h1 className="mb-3 p-1 border-gray-400 font-bold">Tasks</h1>
        <button
          onClick={handleOpen}
          className="flex items-center justify-between px-2 py-1 text-white font-bold rounded-md bg-purple-700"
        >
          <span>New</span>
          <Plus size={22} />
        </button>
      </div>
      {!session && (
        <div>
          <Link href="/sign-in" className="font-bold text-blue-900">
            Sign in
          </Link>{" "}
          or{" "}
          <Link href="/sign-up" className="font-bold text-blue-900">
            Sign up
          </Link>{" "}
          to create and view tasks
        </div>
      )}
      <TaskFormModal
        isOpen={isModalOpen}
        task={seletedTask}
        onClose={onClose}
        addTask={addTask}
        updateTask={updateTask}
      />
      <div>
        <ol className="flex flex-col gap-5">
          {tasks &&
            tasks.map((task) => {
              return (
                <li
                  key={task.id}
                  className="py-3 px-2 rounded-lg border md:border-0  border-purple-700 "
                >
                  <TaskItem task={task} openEditForm={handleEditForm} />
                </li>
              );
            })}
        </ol>
      </div>
    </div>
  );
}
