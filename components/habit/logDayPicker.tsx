import { HabitLog } from "@/prisma/generated/client";

interface Props {
  logs: HabitLog[];
  handleDaySelect: (log: HabitLog) => void;
}

const daysOfTheWeek = ["Sun", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat"];

export function LogDayPicker({ logs, handleDaySelect }: Props) {
  return (
    <div>
      <ul className="flex flex-wrap gap-2">
        {logs.map((logDay, index) => {
          const isCompleted = logDay.completed;
          const todayNumber = new Date().getDay();
          const dayNumber = logDay.date.getDay();
          const hasPassed = new Date().getDay() > logDay.date.getDay();
          const isToday = todayNumber === dayNumber;
          return (
            <li key={index}>
              <button
                onClick={() => handleDaySelect(logDay)}
                className={`relative flex justify-center items-center p-3 w-9 h-9 rounded-full border ${isCompleted ? "border-primary" : isToday ? "border-blue-600 border-2" : hasPassed ? "border-red-600" : "border-black"}`}
              >
                <span
                  className={`z-10 text-xs ${logDay.completed ? "text-white" : hasPassed ? "text-red-600" : "text-black"}`}
                >
                  {daysOfTheWeek[logDay.date.getDay()]}
                </span>
                <div
                  className={`absolute w-full h-full ease-out transition-transform ${isCompleted ? "scale-100 text-white" : "scale-0 text-black"} rounded-full bg-primary`}
                ></div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
