import { useState, useRef } from "react";
import "./ ToastNotification.css";

type ToastType = {
  id: number;
  text: string;
  className: string;
};

type ButtonType = {
  text: string;
  className: string;
};

const ToastNotification = () => {
  const btnData: ButtonType[] = [
    { text: "Success", className: "success" },
    { text: "Warning", className: "warning" },
    { text: "Error", className: "error" },
    { text: "Info", className: "info" },
  ];

  const [toastArray, setToastArray] = useState<ToastType[]>([]);

  // store timers without causing re-render
  const timerRef = useRef<Record<number, ReturnType<typeof setTimeout>>>({});

  const closeToast = (id: number) => {
    // clear timer if exists
    if (timerRef.current[id]) {
      clearTimeout(timerRef.current[id]);
      delete timerRef.current[id];
    }

    setToastArray((prev) => prev.filter((toast) => toast.id !== id));
  };

  const openToast = (item: ButtonType) => {
    const newToast: ToastType = {
      id: Date.now(),
      text: item.text,
      className: item.className,
    };

    setToastArray((prev) => [...prev, newToast]);

    const timer = setTimeout(() => {
      closeToast(newToast.id);
    }, 3000);

    timerRef.current[newToast.id] = timer;
  };

  return (
    <div className="btn-wrapper">
      {btnData.map((item) => (
        <button key={item.text} onClick={() => openToast(item)}>
          {item.text}
        </button>
      ))}

      {toastArray.map((item, idx) => (
        <div
          key={item.id}
          className={`toast ${item.className}`}
          style={{ top: `${20 + idx * 60}px` }}
        >
          {item.text}
          <span onClick={() => closeToast(item.id)}>❌</span>
        </div>
      ))}
    </div>
  );
};

export default ToastNotification;
