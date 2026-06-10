import { ControllerRenderProps } from "react-hook-form";

type FormInputs = {
  name: string;
  frequency: string;
  details?: string | undefined;
  days?: number[] | undefined;
};

interface Props {
  field: ControllerRenderProps<FormInputs, "days">;
}

const daysOfTheWeek = [
  { value: "S", name: "Sunday" },
  { value: "M", name: "Monday" },
  { value: "T", name: "Tuesday" },
  { value: "W", name: "Wednesday" },
  { value: "T", name: "Thursday" },
  { value: "F", name: "Friday" },
  { value: "S", name: "Saturday" },
];

export function DayPicker({ field }: Props) {
  const selectedDays = field.value?.sort() || [];
  const daysText = selectedDays.map(
    (day, index) =>
      `${daysOfTheWeek[day].name}${index !== selectedDays.length - 1 ? ", " : ""}`,
  );

  function toggleDay(index: number) {
    if (selectedDays.includes(index)) {
      field.onChange(selectedDays.filter((d) => d !== index));
    } else {
      field.onChange([...selectedDays, index]);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <ul className="flex gap-2">
        {daysOfTheWeek.map((day, index) => {
          const isChecked = selectedDays.includes(index);

          return (
            <li key={index}>
              <label
                htmlFor={`${day}-${index}`}
                className={`relative flex justify-center items-center p-3 w-4 h-4 rounded-full border ${isChecked ? "border-primary" : "border-black"}`}
              >
                <div
                  className={`absolute w-full h-full ease-out transition-transform ${isChecked ? "scale-100" : "scale-0"} rounded-full bg-primary`}
                ></div>
                <span
                  className={`relative  select-none ${isChecked && "text-white"}`}
                >
                  {day.value}
                </span>
                <input
                  id={`${day}-${index}`}
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleDay(index)}
                  hidden
                />
              </label>
            </li>
          );
        })}
      </ul>
      {selectedDays.length > 0 && (
        <p>
          <span className="font-bold">Every </span>
          {daysText}
        </p>
      )}
    </div>
  );
}
