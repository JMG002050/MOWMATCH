import { useState } from "react";

function Avatar({ name = "MowMatch pro", src, size = "md", circle = false }) {
  const [failedSource, setFailedSource] = useState(null);
  const initials = (name || "MowMatch pro")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase() || "MM";

  return (
    <span
      className={`avatar avatar-${size}${circle ? " avatar-circle" : ""}`}
      role="img"
      aria-label={name || "MowMatch pro"}
    >
      {src && failedSource !== src ? (
        <img src={src} alt="" onError={() => setFailedSource(src)} />
      ) : (
        <span aria-hidden="true">{initials}</span>
      )}
    </span>
  );
}

export default Avatar;
