import { useState } from "react";
import { ControllerRenderProps, FieldValues } from "react-hook-form";

type FormInputs = {
  name: string;
  frequency: string;
  details?: string | undefined;
  days?: number[] | undefined;
};

interface Props {
  field: ControllerRenderProps<FormInputs, "days">;
  isCustom: boolean;
}

const daysOfTheWeek = ["S", "M", "T", "W", "T", "F", "S"];

export function DayPicker({ field }: Props) {
  const selectedDays = field.value || [];

  function toggleDay(index: number) {
    if (selectedDays.includes(index)) {
      field.onChange(selectedDays.filter((d) => d !== index));
    } else {
      field.onChange([...selectedDays, index]);
    }
  }

  return (
    <div className="flex gap-2">
      {daysOfTheWeek.map((day, index) => {
        const isChecked = selectedDays.includes(index);

        return (
          <label
            key={index}
            htmlFor={`${day}-${index}`}
            className={`relative flex justify-center items-center p-3 w-4 h-4 rounded-full border ${isChecked ? "border-primary" : "border-black"}`}
          >
            <div
              className={`absolute w-full h-full ease-out transition-transform ${isChecked ? "scale-100" : "scale-0"} rounded-full bg-primary`}
            ></div>
            <span
              className={`relative  select-none ${isChecked && "text-white"}`}
            >
              {day}
            </span>
            <input
              id={`${day}-${index}`}
              type="checkbox"
              checked={isChecked}
              onChange={() => toggleDay(index)}
              hidden
            />
          </label>
        );
      })}
    </div>
  );
}
