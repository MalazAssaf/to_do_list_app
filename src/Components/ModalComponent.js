import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

export default function ModalComponent({
  title,
  closeTitle,
  confirmTitle,
  children,
  handleAction,
  handleClose,
}) {
  return (
    <Dialog open={true} onClose={handleClose} style={{ direction: "rtl" }}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <DialogContentText>{children}</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>{closeTitle}</Button>
        <Button onClick={handleAction} autoFocus>
          {confirmTitle}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
