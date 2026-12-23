"use client";

import { Toaster } from "react-hot-toast";

const ToastProvider = () => {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 4000,
        style: {
          background: "#111827",
          color: "#ffffff",
          borderRadius: "14px",
          padding: "14px 18px",
          fontSize: "14px",
        },
        success: {
          iconTheme: {
            primary: "#34d399",
            secondary: "#111827",
          },
        },
        error: {
          iconTheme: {
            primary: "#f87171",
            secondary: "#111827",
          },
        },
      }}
    />
  );
};

export default ToastProvider;
