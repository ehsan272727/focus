"use client";

import { getTodayTasks } from "@/app/actions/overview";
import { Task } from "@/prisma/generated/client";
import { Check } from "lucide-react";
import { useEffect, useState } from "react";

interface Props {
  userId: string;
}

export function TaskOverview({ userId }: Props) {
  const [tasks, setTasks] = useState<Task[] | null>(null);
  const totalTasks = tasks?.length || 0;
  const completedTasks = tasks?.filter((task) => task.completed).length || 0;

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
    <div className="max-w-fit flex gap-3 p-2 shadow-sm border border-gray-200 rounded-md">
      <div>
        <h2 className="font-bold">Tasks for today completed</h2>
        <div>
          {completedTasks} of {totalTasks} Tasks
        </div>
      </div>
      <div className="w-10 h-10 flex justify-center items-center rounded-full bg-green-600">
        <Check className="text-white size-8" />
      </div>
    </div>
  );
}
