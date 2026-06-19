"use client";

import { getTodayTasks } from "@/app/actions/overview";
import { Task } from "@/prisma/generated/client";
import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { toggleTaskComplete } from "@/app/actions/task";
import { useRouter } from "next/navigation";

interface Props {
  userId: string;
}

export function TaskOverview({ userId }: Props) {
  const [tasks, setTasks] = useState<Task[] | null>(null);
  const totalTasks = tasks?.length || 0;
  const completedTasks = tasks?.filter((task) => task.completed).length || 0;

  const router = useRouter();

  useEffect(() => {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);
    getTodayTasks({ userId, startOfToday, endOfToday }).then((tasks) =>
      setTasks(tasks),
    );
  }, [userId]);

  return (
    <div>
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
            <Link href="">View all</Link>
          </div>
          <div>
            <ul>
              {tasks?.map((task) => (
                <li key={task.id} className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      toggleTaskComplete(task);
                    }}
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
