import { createContext, useContext } from "react";
import { useState } from "react";
import SnackBar from "../Components/SnackBar";

export const ToastContext = createContext({});

export const ToastProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  function showHideToast(message) {
    setOpen(true);
    setMessage(message);
    setTimeout(() => {
      setOpen(false);
    }, 2000);
  }
  return (
    <ToastContext value={{ showHideToast }}>
      <SnackBar open={open} message={message} />
      {children}
    </ToastContext>
  );
};

export const useToastContext = () => {
  return useContext(ToastContext);
};
