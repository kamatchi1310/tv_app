import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from "@mui/material";

type ErrorDialogProps = {
  open: boolean;
  onClose: () => void;
  message: string;
};

const ErrorDialog: React.FC<ErrorDialogProps> = ({
  open,
  onClose,
  message,
}) => {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>
        {message.toLocaleLowerCase().includes("success") ? "Success" : "Error"}
      </DialogTitle>

      <DialogContent>
        <DialogContentText>{message}</DialogContentText>
      </DialogContent>

      <DialogActions>
        <Button
          onClick={onClose}
          variant="contained"
          color={
            message.toLocaleLowerCase().includes("success")
              ? "success"
              : "error"
          }
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ErrorDialog;
