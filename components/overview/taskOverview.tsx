"use client";

import { getTodayTasks } from "@/app/actions/overview";
import { Task } from "@/prisma/generated/client";
import { Check, MoveRight } from "lucide-react";
import { useEffect, useOptimistic, useState, useTransition } from "react";
import Link from "next/link";
import { updateTask } from "@/app/actions/task";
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

  function handleToggleClick(task: Task, index: number) {
    startTransition(async () => {
      const isCompleted = !optimisticTasks[index].completed;
      const getCompletedAt = (isComplete: boolean) =>
        isComplete ? new Date() : null;

      toggleOptimistic(task.id);

      try {
        await updateTask({
          task,
          newData: {
            completed: isCompleted,
            completedAt: getCompletedAt(isCompleted),
          },
        });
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
    <div className="md:max-w-96 flex-1">
      <div className="p-2.5 rounded-md shadow-md border border-gray-200">
        <div className="flex flex-col gap-2.5">
          <div className="flex justify-between">
            <h2 className="lg:text-lg font-bold">Today Tasks</h2>
            <Link href="/habits" className="group flex items-center gap-1">
              <span className="transition-transform ease-out translate-x-5 group-hover:-translate-x-0.5">
                View all
              </span>
              <MoveRight className="transition-[opacity,transform] ease-out  size-4 translate-x-0.5 opacity-0 group-hover:opacity-100 group-hover:-translate-x-0.5" />
            </Link>
          </div>
          <div>
            <ul className="max-h-40 overflow-y-auto flex flex-col gap-3">
              {optimisticTasks.map((task, index) => (
                <li key={task.id} className="flex items-center gap-3">
                  <button
                    onClick={() => handleToggleClick(task, index)}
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
