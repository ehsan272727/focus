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
import { Task } from "@/prisma/generated/client";

interface Data {
  title: string;
  description?: string;
  dueDate: Date | null;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  addTask: (data: Data) => Promise<void>;
  updateTask: (task: Task, newData: Data) => Promise<void>;
  task: Task | null;
}

const schema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  dueDate: z.custom<Dayjs>().nullable().optional(),
});

type Inputs = z.infer<typeof schema>;

const Transition = forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement;
  },
  ref: React.Ref<unknown>,
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export function TaskFormModal({
  isOpen,
  onClose,
  addTask,
  updateTask,
  task,
}: Props) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    reset({
      title: task?.title || "",
      description: task?.description || "",
      dueDate: task?.dueDate ? dayjs(task.dueDate) : null,
    });
  }, [task, reset]);

  function onSubmit(data: Inputs) {
    const { title, description, dueDate: date } = data;

    const dueDate = date ? date.toDate() : null;
    try {
      if (task) {
        updateTask(task, { title, description, dueDate });
        toast.success("UPDATED Task");
      } else {
        addTask({ title, description, dueDate });
        toast.success("ADDED Task");
      }
    } catch (error) {
      toast.error("There was an error");
    }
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
          {task ? "Edit Task" : "New Task"}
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
            name="title"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                error={!!fieldState.error}
                helperText={fieldState.error ? "Title is required" : ""}
                variant="standard"
                label="Tast Title *"
              />
            )}
          />
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <TextField
                value={field.value}
                onChange={(newValue) => field.onChange(newValue)}
                variant="standard"
                label="Descripton"
                multiline
              />
            )}
          />
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Controller
              name="dueDate"
              control={control}
              render={({ field }) => (
                <DatePicker {...field} label="Due Date" name="startDate" />
              )}
            />
          </LocalizationProvider>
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
          className="flex-1 max-w-52 bg-purple-700"
        >
          {task ? "Save" : "Add"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
