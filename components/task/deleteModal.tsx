import { Task } from "@/prisma/generated/client";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";

interface Props {
  task: Task;
  isOpen: boolean;
  handleConfirm: () => void;
  handleClose: () => void;
}

export function DeleteModal({
  task,
  isOpen,
  handleConfirm,
  handleClose,
}: Props) {
  return (
    <Dialog
      open={isOpen}
      onClose={handleClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      role="alertdialog"
    >
      <DialogTitle>Are you sure you want to delete this Task?</DialogTitle>
      <DialogContent>
        <div className="p-1 rounded-md border border-primary">
          <h2 className="font-bold">{task.title}</h2>
          {task.description && (
            <p className="text-sm text-gray-600">{task.description}</p>
          )}
        </div>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} variant="outlined">
          No
        </Button>
        <Button onClick={handleConfirm} variant="contained">
          Yes
        </Button>
      </DialogActions>
    </Dialog>
  );
}
