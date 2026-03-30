import React from "react";

function Alert({ variant, children }) {
  let color;

  if (variant === "success") color = "green";
  else if (variant === "warning") color = "orange";
  else if (variant === "error") color = "red";

  return <p style={{ color }}>{children}</p>;
}

export default Alert;