"use client";

import { TaskFormModal } from "@/components";
import { TaskItem } from "@/components/task/taskItem";
import { Task } from "@/prisma/generated/client";
import { Plus } from "lucide-react";
import { useMemo, useOptimistic, useState, useTransition } from "react";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { getTasks, updateTask } from "@/app/actions/task";
import toast from "react-hot-toast";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

type FilterOptions = "all" | "pending" | "completed";

export function TasksClient() {
  const { data: tasks = [] } = useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });

  const queryClient = useQueryClient();
  const toggleMutation = useMutation({
    mutationFn: updateTask,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
    onMutate: () => {},
  });
  const [seletedTask, setSelectedTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskFilter, setTaskFilter] = useState<FilterOptions>("all");
  const filteredTasks = useMemo<Task[]>(
    () => filterTasks(),
    [tasks, taskFilter],
  );
  const [optimisticTasks, updateOptimistic] = useOptimistic(
    filteredTasks,
    (currTasks: Task[], action: { targetTask: Task; data: Partial<Task> }) => {
      return currTasks?.map((task) =>
        task.id === action.targetTask?.id ? { ...task, ...action.data } : task,
      );
    },
  );

  const [isPending, startTransition] = useTransition();

  function handleTaskUpdate(task: Task, newData: Partial<Task>) {
    const taskUpdatePromise = new Promise(async (resolve, reject) => {
      // 2. Kick off the low-priority React transition inside the executor
      startTransition(async () => {
        updateOptimistic({ targetTask: task, data: newData });
        try {
          await updateTask({ task, newData, path: "/tasks" });
          resolve(true);
        } catch (error) {
          updateOptimistic({ targetTask: task, data: task });
          reject(error);
        }
      });
    });

    // 3. Feed the high-priority outer promise to react-hot-toast
    toast.promise(taskUpdatePromise, {
      loading: "Updating Task",
      success: "Task Updated",
      error: "An error happened",
    });
  }

  function handleToggleClick(task: Task, index: number) {
    startTransition(async () => {
      const isCompleted = !optimisticTasks[index].completed;
      const getCompletedAt = (isComplete: boolean) =>
        isComplete ? new Date() : null;

      updateOptimistic({
        targetTask: task,
        data: {
          completed: isCompleted,
          completedAt: getCompletedAt(isCompleted),
        },
      });

      try {
        await updateTask({
          task,
          newData: {
            completed: isCompleted,
            completedAt: getCompletedAt(isCompleted),
          },
          path: "/tasks",
        });
      } catch (error) {
        updateOptimistic({
          targetTask: task,
          data: {
            completed: !isCompleted,
            completedAt: getCompletedAt(isCompleted),
          },
        });
        toast.error("An error happened");
      }
    });
  }

  function filterTasks() {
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
      <TaskFormModal
        isOpen={isModalOpen}
        task={seletedTask}
        handleUpdate={({ task, newData }) => handleTaskUpdate(task, newData)}
        onClose={onClose}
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
          {optimisticTasks &&
            optimisticTasks.map((task, index) => {
              return (
                <li key={task.id}>
                  <TaskItem
                    task={task}
                    toggleCompleted={() => handleToggleClick(task, index)}
                    openEditForm={handleEditForm}
                  />
                </li>
              );
            })}
        </ol>
      </div>
    </div>
  );
}
