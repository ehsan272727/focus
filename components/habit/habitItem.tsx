"use client";

import { Habit } from "@/prisma/generated/client";
import { EllipsisVertical, Pencil, Trash } from "lucide-react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { MouseEvent, useId, useState } from "react";
import { DeleteModal } from "./deleteModal";
import { deleteHabit } from "@/app/actions/habit";

const daysOfTheWeek = [
  { value: "S", name: "Sunday" },
  { value: "M", name: "Monday" },
  { value: "T", name: "Tuesday" },
  { value: "W", name: "Wednesday" },
  { value: "T", name: "Thursday" },
  { value: "F", name: "Friday" },
  { value: "S", name: "Saturday" },
];

interface Props {
  habit: Habit;
  openEditForm: (habit: Habit) => void;
}

export function HabitItem({ habit, openEditForm }: Props) {
  const id = useId();
  const buttonId = `${id}-button`;
  const menuId = `${id}-menu`;
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const isMenuOpen = Boolean(anchorEl);

  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState<boolean>(false);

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
    deleteHabit(habit);
  };

  return (
    <div
      className={`flex flex-col bg-gray-50 gap-2 py-3 px-2 rounded-lg border-primary ${anchorEl && "bg-primary-light"}`}
    >
      <div className="flex justify-between items-center">
        <div className="flex-1 flex flex-col gap-1">
          <div className="font-bold">{habit.name}</div>
          {habit.details && (
            <p className="text-sm text-gray-600">{habit.details}</p>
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
                openEditForm(habit);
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
              habit={habit}
              isOpen={isConfirmModalOpen}
              handleConfirm={handleDeleteConfirm}
              handleClose={handleCloseModal}
            />
          </Menu>
        </div>
      </div>
      <div>
        {habit.frequency === "DAILY" && (
          <p className="font-bold text-primary">Every Day</p>
        )}
      </div>
    </div>
  );
}
