"use client";

import { Task } from "@/prisma/generated/client";
import { Check, EllipsisVertical, Pencil, Trash } from "lucide-react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import {
  MouseEvent,
  useId,
  useOptimistic,
  useState,
  useTransition,
} from "react";
import { DeleteModal } from "./deleteModal";
import { deleteTask, toggleTaskComplete } from "@/app/actions/task";
import toast from "react-hot-toast";
import clsx from "clsx";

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

function isToday(date: Date) {
  const now = new Date();
  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  );
}

function isTomorrow(date: Date) {
  const d1 = new Date(date);
  d1.setDate(d1.getDate() - 1);
  return isToday(d1);
}

export function TaskItem({ task, openEditForm }: Props) {
  const [optimisticTask, toggleOptimistic] = useOptimistic(
    task,
    (currTask: Task) => {
      return {
        ...currTask,
        completed: !currTask.completed,
      };
    },
  );
  const [isPending, startTransition] = useTransition();

  const id = useId();
  const buttonId = `${id}-button`;
  const menuId = `${id}-menu`;
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const isMenuOpen = Boolean(anchorEl);

  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState<boolean>(false);

  const formatTime = (date: Date) => {
    if (isToday(date)) {
      return "Today";
    } else if (isTomorrow(date)) {
      return "Tomorrow";
    }
    return `${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
  };

  const toggleComplete = () => {
    startTransition(async () => {
      toggleOptimistic(task);

      try {
        await toggleTaskComplete(task.id, !optimisticTask.completed, "/tasks");
      } catch (error) {
        toggleOptimistic(task);
        toast.error("An error happened");
      }
    });
  };

  const handleCloseModal = () => {
    setIsConfirmModalOpen(false);
    setAnchorEl(null);
  };

  const handleOpenMenu = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleDeleteConfirm = () => {
    setIsConfirmModalOpen(false);
    handleCloseMenu();
    deleteTask(task);
  };

  return (
    <div
      className={clsx(
        "flex justify-between items-center gap-2 py-3 px-2 rounded-lg border-primary",
        anchorEl ? "bg-primary-light" : "bg-gray-50",
      )}
    >
      <button
        onClick={toggleComplete}
        className={clsx(
          "self-start flex justify-center items-center mt-1 w-6 h-6 md:w-7 md:h-7 border border-gray-400 rounded-full",
          optimisticTask.completed && "bg-green-700",
        )}
      >
        {optimisticTask.completed && <Check size={20} color="#ffffff" />}
      </button>
      <div className="flex-1 flex flex-col gap-1">
        <div
          className={`font-bold ${optimisticTask.completed ? "line-through" : ""}`}
        >
          {task.title}
        </div>
        {task.description && (
          <p className="text-sm text-gray-600">{task.description}</p>
        )}
        {task.dueDate && !optimisticTask.completed && (
          <div className="text-sm text-gray-600">
            {formatTime(task.dueDate)}
          </div>
        )}
        {optimisticTask.completed && optimisticTask.completedAt && (
          <div className="flex flex-col text-gray-600">
            <div className="text-xs">completed at</div>
            <div className="text-xs md:text-md">
              {formatTime(optimisticTask.completedAt)}
            </div>
          </div>
        )}
      </div>
      <div className="ml-auto">
        <Button
          id={buttonId}
          aria-controls={isMenuOpen ? menuId : undefined}
          aria-haspopup="true"
          aria-expanded={isMenuOpen}
          onClick={handleOpenMenu}
          className="cursor-pointer"
        >
          <EllipsisVertical />
        </Button>
        <Menu
          id={menuId}
          anchorEl={anchorEl}
          open={isMenuOpen}
          onClose={handleCloseMenu}
          slotProps={{
            list: {
              "aria-labelledby": buttonId,
            },
          }}
        >
          <MenuItem
            onClick={() => {
              openEditForm(task);
              handleCloseMenu();
            }}
          >
            <div className="flex items-center gap-2">
              <Pencil className="size-5 xl:size-6" />
              <span className="xl:text-lg">Edit</span>
            </div>
          </MenuItem>
          <MenuItem
            onClick={() => {
              setIsConfirmModalOpen(true);
            }}
          >
            <div className="flex items-center gap-2">
              <Trash className="size-5 xl:size-6" />
              <span className="xl:text-lg">Remove</span>
            </div>
          </MenuItem>
          <DeleteModal
            task={task}
            isOpen={isConfirmModalOpen}
            handleConfirm={handleDeleteConfirm}
            handleClose={handleCloseModal}
          />
        </Menu>
      </div>
    </div>
  );
}
