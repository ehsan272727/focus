"use client";

import { Habit, HabitLog } from "@/prisma/generated/client";
import { Check, EllipsisVertical, Pencil, Trash } from "lucide-react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import {
  MouseEvent,
  useEffect,
  useId,
  useOptimistic,
  useState,
  useTransition,
} from "react";
import { DeleteModal } from "./deleteModal";
import { deleteHabit, toggleHabitLog } from "@/app/actions/habit";
import { getHabitLogs } from "@/app/actions/habit";
import CircularProgress from "@mui/material/CircularProgress";
import { LogDayPicker } from "./logDayPicker";
import toast from "react-hot-toast";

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

  const [habitLogs, setHabitLogs] = useState<HabitLog[]>([]);
  const [optimisticLogs, updateOptimistic] = useOptimistic(
    habitLogs,
    (currLogs: HabitLog[], updatedLog: HabitLog) =>
      currLogs.map((log) => (log.id === updatedLog.id ? updatedLog : log)),
  );

  const lastLog = optimisticLogs.length > 0 ? optimisticLogs.at(-1) : false;

  const [isTransitioning, startTransition] = useTransition();

  const isPending = !lastLog || isTransitioning;

  const handleToggleLog = (log: HabitLog) => {
    startTransition(async () => {
      updateOptimistic({ ...log, completed: !log.completed });
      try {
        await toggleHabitLog(log);
        toast.success("Habit Updated");
      } catch (error) {
        updateOptimistic({ ...log, completed: log.completed });
        toast.error("An error happened");
      }
    });
  };

  useEffect(() => {
    getHabitLogs(habit).then((logs) => {
      setHabitLogs(logs);
    });
  }, [habit]);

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
          <div className="flex flex-col gap-2">
            <p className="font-bold text-primary">Every Day</p>
            {!isPending ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleToggleLog(lastLog)}
                  className={`self-start flex justify-center items-center mt-1 w-6 h-6 md:w-7 md:h-7 border border-gray-400 rounded-full ${lastLog.completed ? "bg-green-700" : ""}`}
                >
                  {lastLog.completed && <Check size={20} color="#ffffff" />}
                </button>
                <div>{lastLog.completed ? "Today is Done" : "Today"}</div>
              </div>
            ) : (
              <CircularProgress
                aria-label="updating log"
                className="w-7! h-7! md:w-8! md:h-8!"
              />
            )}
          </div>
        )}
        {habit.frequency === "WEEKLY" && (
          <div className="flex flex-col gap-2">
            <p className="font-bold text-primary">Every Week</p>
            {!isPending ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleToggleLog(lastLog)}
                  className={`self-start flex justify-center items-center mt-1 w-6 h-6 md:w-7 md:h-7 border border-gray-400 rounded-full ${lastLog.completed ? "bg-green-700" : ""}`}
                >
                  {lastLog.completed && <Check size={20} color="#ffffff" />}
                </button>
                <div>
                  {lastLog.completed ? "This Week is Done" : "This Week"}
                </div>
              </div>
            ) : (
              <CircularProgress
                aria-label="updating log"
                className="w-7! h-7! md:w-8! md:h-8!"
              />
            )}
          </div>
        )}
        {habit.frequency === "CUSTOM" && (
          <div className="flex flex-col gap-2">
            <p className="font-bold text-primary">Every</p>
            {habit.frequency === "CUSTOM" && (
              <LogDayPicker
                logs={optimisticLogs}
                handleDaySelect={handleToggleLog}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
