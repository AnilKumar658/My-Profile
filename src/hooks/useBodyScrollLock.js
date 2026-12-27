import { useEffect } from "react";

export function useBodyScrollLock(isLocked, onEscape) {
  useEffect(() => {
    if (isLocked) {
      document.documentElement.classList.add("modal-open");
      document.body.classList.add("modal-open");
    } else {
      document.documentElement.classList.remove("modal-open");
      document.body.classList.remove("modal-open");
    }

    const handleKeyDown = (e) => {
      if (e.key === "Escape" && onEscape) onEscape();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.documentElement.classList.remove("modal-open");
      document.body.classList.remove("modal-open");
    };
  }, [isLocked, onEscape]);
}
