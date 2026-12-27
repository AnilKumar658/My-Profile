import React from "react";

export function ScrollProgressBar({ progress }) {
  return <div className="scroll-progress-bar" style={{ width: `${progress}%` }} />;
}
