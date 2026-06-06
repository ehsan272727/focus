"use client";

import { TaskFormModal } from "@/components";
import { TaskItem } from "@/components/task/taskItem";
import { Task } from "@/prisma/generated/client";
import { Plus } from "lucide-react";
import { Session } from "next-auth";
import Link from "next/link";
import { useMemo, useState } from "react";
import { addTask } from "./addTask";
import { updateTask } from "./updateTask";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { deleteTask } from "./deleteTask";

interface Props {
  tasks: Task[] | null;
  session: Session | null;
}

type FilterOptions = "all" | "pending" | "completed";

export function TasksClient({ tasks, session }: Props) {
  const [seletedTask, setSelectedTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskFilter, setTaskFilter] = useState<FilterOptions>("all");
  const filteredTasks = useMemo<Task[] | null>(
    () => filterTasks(),
    [tasks, taskFilter],
  );

  function filterTasks() {
    if (!tasks) {
      return null;
    }
    switch (taskFilter) {
      case "completed":
        return tasks.filter((task) => task.completed === true);

      case "pending":
        return tasks.filter((task) => task.completed === false);
      default:
        return tasks;
    }
  }

  const handleOpen = () => {
    setIsModalOpen(true);
  };

  const onClose = () => {
    setIsModalOpen(false);
    setSelectedTask(null);
  };

  const handleEditForm = (task: Task) => {
    setSelectedTask(task);
    handleOpen();
  };

  const handleTaskFilterChange = (
    e: React.MouseEvent<HTMLElement>,
    selectedFilter: FilterOptions,
  ) => {
    if (selectedFilter !== null) {
      setTaskFilter(selectedFilter);
    }
  };

  return (
    <div>
      <div className="flex gap-2 justify-between items-baseline">
        <h1 className="mb-3 p-1 border-gray-400 font-bold text-2xl md:text-3xl">
          Tasks
        </h1>
        <button
          onClick={handleOpen}
          className="flex items-center justify-between px-2 py-1 text-white font-bold rounded-md bg-primary"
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
        <div className="mb-5">
          <ToggleButtonGroup
            value={taskFilter}
            exclusive
            color="primary"
            onChange={handleTaskFilterChange}
          >
            <ToggleButton
              value="all"
              className="p-2 rounded-2xl rounded-r-none"
            >
              All
            </ToggleButton>
            <ToggleButton value="pending" className="p-2">
              Pending
            </ToggleButton>
            <ToggleButton
              value="completed"
              className="p-2 rounded-2xl rounded-l-none"
            >
              Completed
            </ToggleButton>
          </ToggleButtonGroup>
        </div>
        <ol className="flex flex-col gap-5">
          {filteredTasks &&
            filteredTasks.map((task) => {
              return (
                <li key={task.id}>
                  <TaskItem
                    task={task}
                    openEditForm={handleEditForm}
                    deleteTask={deleteTask}
                  />
                </li>
              );
            })}
        </ol>
      </div>
    </div>
  );
}
