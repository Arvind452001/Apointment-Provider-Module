import React from "react";

const Loader = ({
  size = "md",        // sm | md | lg
  fullScreen = false, // full page loader
}) => {
  const sizeClass =
    size === "sm"
      ? "spinner-border-sm"
      : size === "lg"
      ? "spinner-border-lg"
      : "";

  const spinner = (
    <div className="d-flex justify-content-center align-items-center">
      <div className={`spinner-border ${sizeClass}`} role="status"></div>
    </div>
  );

  if (fullScreen) {
    return (
      <div
        style={{
          height: "100vh",
          width: "100%",
          position: "fixed",
          top: 0,
          left: 0,
          background: "rgba(255,255,255,0.6)",
          zIndex: 9999,
        }}
        className="d-flex justify-content-center align-items-center"
      >
        {spinner}
      </div>
    );
  }

  return spinner;
};

export default Loader;