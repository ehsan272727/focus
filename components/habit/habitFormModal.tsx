import { zodResolver } from "@hookform/resolvers/zod";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";
import TextField from "@mui/material/TextField";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { TransitionProps } from "@mui/material/transitions";
import { CircleX } from "lucide-react";
import { forwardRef, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import dayjs, { Dayjs } from "dayjs";
import toast from "react-hot-toast";
import { Habit } from "@/prisma/generated/client";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import { HabitCreateInput } from "@/prisma/generated/models";

interface Data {
  title: string;
  description?: string;
  dueDate: Date | null;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  addHabit: (habit: Habit) => Promise<void>;
  updateHabit: (habit: Habit, newData: HabitCreateInput) => Promise<void>;
  habit: Habit | null;
}

const frequencyOptions = ["DAILY", "WEEKLY", "CUSTOM"];

const schema = z
  .object({
    name: z.string().min(1),
    details: z.string().optional(),
    frequency: z.enum(frequencyOptions),
    days: z.array(z.number()).optional(),
  })
  .refine(
    (data) => {
      if (data.frequency === "CUSTOM") {
        return data.days && data.days.length > 0;
      }
      return true;
    },
    {
      error: "Days are required",
      path: ["days"],
    },
  );

type Inputs = z.infer<typeof schema>;

const Transition = forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement;
  },
  ref: React.Ref<unknown>,
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export function HabitFormModal({
  isOpen,
  onClose,
  addHabit,
  updateHabit,
  habit,
}: Props) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    resolver: zodResolver(schema),
    defaultValues: {
      frequency: "DAILY",
    },
  });

  useEffect(() => {
    reset({});
  }, [habit, reset]);

  function onSubmit(data: Inputs) {
    // const dueDate = date ? date.toDate() : null;
    // try {
    //   if (habit) {
    //     updateHabit();
    //     toast.success("UPDATED Task");
    //   } else {
    //     addHabit();
    //     toast.success("ADDED Task");
    //   }
    // } catch (error) {
    //   toast.error("There was an error");
    // }
    handleClose();
  }

  function handleClose() {
    reset();
    onClose();
  }

  return (
    <Dialog
      fullScreen
      open={isOpen}
      slots={{
        transition: Transition,
      }}
      keepMounted
      onClose={handleClose}
    >
      <div className="flex items-center justify-between">
        <DialogTitle className="justify-between text-lg md:text-xl">
          {habit ? "Edit Habit" : "New Habit"}
        </DialogTitle>
        <button onClick={handleClose} className="h-fit p-5">
          <CircleX />
        </button>
      </div>
      <DialogContent className="flex-none mb-4">
        <form
          onSubmit={handleSubmit(onSubmit)}
          id="new-task-form"
          className="flex flex-col gap-10 max-w-60"
        >
          <Controller
            name="name"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                error={!!fieldState.error}
                helperText={fieldState.error ? "Title is required" : ""}
                variant="standard"
                label="Habit Name *"
              />
            )}
          />
          <Controller
            name="details"
            control={control}
            render={({ field }) => (
              <TextField
                value={field.value}
                onChange={(newValue) => field.onChange(newValue)}
                variant="standard"
                label="Details"
                multiline
              />
            )}
          />
          <Controller
            name="frequency"
            control={control}
            render={({ field }) => (
              <div className="flex flex-col gap-2">
                {frequencyOptions.map((item) => (
                  <FormControlLabel
                    key={item}
                    label={item}
                    control={
                      <Checkbox
                        checked={field.value === item}
                        onChange={() => field.onChange(item)}
                      />
                    }
                  />
                ))}
              </div>
            )}
          />
        </form>
      </DialogContent>
      <DialogActions className="justify-start gap-1">
        <Button
          onClick={handleClose}
          className="flex-1 max-w-52 text-black border"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          form="new-task-form"
          variant="contained"
          className="flex-1 max-w-52"
        >
          {habit ? "Save" : "Add"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
