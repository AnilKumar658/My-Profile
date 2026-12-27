import React from "react";
import { Icon } from "../ui/Icons";

export function BackToTop({ visible }) {
  return (
    <button
      className={`back-to-top-btn ${visible ? "visible" : ""}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll back to top"
      title="Scroll to Top"
    >
      <Icon name="arrow-up" size={18} />
    </button>
  );
}
