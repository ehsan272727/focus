"use client";

import { HabitFormModal, HabitItem } from "@/components/habit";
import { Habit } from "@/prisma/generated/client";
import { Plus } from "lucide-react";
import { useState } from "react";
import { addHabit } from "./addHabit";
import { updateHabit } from "./updateHabit";
import { deleteHabit } from "./deleteHabit";

interface Props {
  habits: Habit[] | null;
}

export function HabitsClient({ habits }: Props) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedHabit, setSelectedHabit] = useState<Habit | null>(null);

  const handleOpen = () => {
    setIsModalOpen(true);
  };

  const onClose = () => {
    setIsModalOpen(false);
    setSelectedHabit(null);
  };

  const handleEditForm = (habit: Habit) => {
    setSelectedHabit(habit);
    handleOpen();
  };

  return (
    <div>
      <HabitFormModal
        habit={selectedHabit}
        isOpen={isModalOpen}
        onClose={onClose}
        addHabit={addHabit}
        updateHabit={updateHabit}
      />
      <div className="flex gap-2 justify-between items-baseline">
        <h1 className="mb-3 p-1 border-gray-400 font-bold text-2xl md:text-3xl">
          Habits
        </h1>
        <button
          onClick={handleOpen}
          className="flex items-center justify-between px-2 py-1 text-white font-bold rounded-md bg-primary"
        >
          <span>New</span>
          <Plus size={22} />
        </button>
      </div>
      <ol className="flex flex-col gap-5">
        {habits &&
          habits.map((habit) => {
            return (
              <li key={habit.id}>
                <HabitItem
                  habit={habit}
                  openEditForm={handleEditForm}
                  deleteTask={deleteHabit}
                />
              </li>
            );
          })}
      </ol>
    </div>
  );
}
