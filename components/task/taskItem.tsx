"use client";

import { Task } from "@/prisma/generated/client";
import { Check, EllipsisVertical, Pencil, Trash } from "lucide-react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { MouseEvent, useId, useState } from "react";
import { DeleteModal } from "./deleteModal";
import { deleteTask } from "@/app/actions/task";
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
  toggleCompleted: () => void;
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

export function TaskItem({ task, openEditForm, toggleCompleted }: Props) {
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
        onClick={toggleCompleted}
        className={clsx(
          "self-start flex justify-center items-center mt-1 w-6 h-6 md:w-7 md:h-7 border border-gray-400 rounded-full",
          task.completed && "bg-green-700",
        )}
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
