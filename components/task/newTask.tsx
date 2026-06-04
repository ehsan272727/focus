import { zodResolver } from "@hookform/resolvers/zod";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";
import TextField from "@mui/material/TextField";
import { TransitionProps } from "@mui/material/transitions";
import { CircleX } from "lucide-react";
import { forwardRef } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";

interface Props {
  isOpen: boolean;
  handleClose: () => void;
}

const schema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  dueDate: z.date().optional(),
});

type Inputs = z.infer<typeof schema>;

const Transition = forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<any, any>;
  },
  ref: React.Ref<unknown>,
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export function NewTaskModal({ isOpen, handleClose }: Props) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
    },
  });

  function onSubmit(data: Inputs) {
    const { title, description, dueDate } = data;

    console.log(title);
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
          New Task
        </DialogTitle>
        <button onClick={handleClose} className="h-fit p-5">
          <CircleX />
        </button>
      </div>
      <DialogContent>
        <form onSubmit={handleSubmit(onSubmit)} id="new-task-form">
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
        </form>
      </DialogContent>
      <DialogActions className="justify-center">
        <Button onClick={handleClose} className="text-black border">
          Cancel
        </Button>
        <Button
          type="submit"
          form="new-task-form"
          variant="contained"
          className="bg-purple-700"
        >
          Add
        </Button>
      </DialogActions>
    </Dialog>
  );
}
