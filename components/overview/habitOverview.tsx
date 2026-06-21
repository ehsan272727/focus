"use client";

import { getTodayHabits } from "@/app/actions/overview";
import { Habit } from "@/prisma/generated/client";
import { Frown, Hexagon, MoveRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Props {
  userId: string;
}

export function HabitOverview({ userId }: Props) {
  const [habits, setHabits] = useState<Habit[] | null>([]);

  useEffect(() => {
    const func = async () => {
      let result = null;
      try {
        result = await getTodayHabits(userId);
        setHabits(result);
      } catch (error) {
        setHabits(null);
      }
    };
    func();
  }, [userId]);

  return (
    <div className="max-w-96 flex-1 flex flex-col gap-3">
      <div className="flex flex-col gap-3 p-2.5 rounded-md shadow-md border border-gray-200">
        <div className="flex justify-between">
          <h2 className="lg:text-lg font-bold">Today Habits</h2>
          <Link href="/habits" className="group flex items-center gap-1">
            <span className="transition-transform ease-out translate-x-5 group-hover:-translate-x-0.5">
              View all
            </span>
            <MoveRight className="transition-[opacity,transform] ease-out  size-4 translate-x-0.5 opacity-0 group-hover:opacity-100 group-hover:-translate-x-0.5" />
          </Link>
        </div>
        {!habits && (
          <p className="flex gap-2 font-bold">
            <span>Could not get habits</span>
            <Frown />
          </p>
        )}
        {habits && (
          <div>
            <ul>
              {habits.map((habit) => {
                return (
                  <li key={habit.id} className="flex items-center gap-2">
                    <Hexagon className="text-gray-600" />
                    <span>{habit.name}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
