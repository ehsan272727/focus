"use client";

import { getTodayTasks } from "@/app/actions/overview";
import { Task } from "@/prisma/generated/client";
import { Check } from "lucide-react";
import { useEffect, useOptimistic, useState, useTransition } from "react";
import Link from "next/link";
import { toggleTaskComplete } from "@/app/actions/task";
import toast from "react-hot-toast";

interface Props {
  userId: string;
}

export function TaskOverview({ userId }: Props) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [optimisticTasks, toggleOptimistic] = useOptimistic(
    tasks,
    (currTasks: Task[], taskId: number) =>
      currTasks?.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
  );
  const [isPending, startTransition] = useTransition();
  const totalTasks = optimisticTasks?.length || 0;
  const completedTasks =
    optimisticTasks?.filter((task) => task.completed).length || 0;

  const fetchTasks = () => {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);
    getTodayTasks({ userId, startOfToday, endOfToday }).then((tasks) => {
      setTasks(tasks || []);
    });
  };

  useEffect(() => {
    fetchTasks();
  }, [userId]);

  function handleToggleClick(task: Task) {
    startTransition(async () => {
      toggleOptimistic(task.id);

      try {
        await toggleTaskComplete(task);
      } catch (error) {
        toggleOptimistic(task.id);
        fetchTasks();
        toast.error("An error happened");
        return;
      }

      fetchTasks();
    });
  }

  return (
    <div className="max-w-96 flex flex-col gap-3">
      <div className="max-w-fit flex gap-3 p-2 shadow-sm border border-gray-200 rounded-md">
        <div>
          <h2 className="font-bold">completed Tasks for today</h2>
          <div>
            {completedTasks} of {totalTasks} Tasks
          </div>
        </div>
        <div className="w-10 h-10 flex justify-center items-center rounded-full bg-green-600">
          <Check className="text-white size-8" />
        </div>
      </div>
      <div className="p-2.5 rounded-md shadow-md border border-gray-200">
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Today&apos;s Tasks</h2>
            <Link href="/tasks">View all</Link>
          </div>
          <div>
            <ul className="max-h-40 overflow-y-auto flex flex-col gap-3">
              {optimisticTasks.map((task) => (
                <li key={task.id} className="flex items-center gap-3">
                  <button
                    onClick={() => handleToggleClick(task)}
                    className={`self-start flex justify-center items-center mt-1 w-6 h-6 md:w-7 md:h-7 border border-gray-400 rounded-full ${task.completed ? "bg-green-700" : ""}`}
                  >
                    {task.completed && <Check size={20} color="#ffffff" />}
                  </button>
                  <div>{task.title}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
