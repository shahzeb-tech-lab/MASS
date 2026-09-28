import "./MASSLogo.module.css";

interface MASSLogoProps {
  variant?: "full" | "compact";
  className?: string;
}

function MASSMark() {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="MASS logo"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
    >
      {/* Outer system frame */}
      <rect
        x="5"
        y="5"
        width="54"
        height="54"
        rx="17"
        className="mass-logo-frame"
      />

      {/* Central M / agent structure */}
      <path
        d="M15 43V22L24 32L32 18L40 32L49 22V43"
        className="mass-logo-main"
      />

      {/* Central intelligence node */}
      <circle
        cx="32"
        cy="18"
        r="3"
        className="mass-logo-node"
      />

      {/* Agent connection line */}
      <path
        d="M20 48H44"
        className="mass-logo-connection"
      />

      {/* Side nodes */}
      <circle
        cx="15"
        cy="22"
        r="2.5"
        className="mass-logo-node"
      />

      <circle
        cx="49"
        cy="22"
        r="2.5"
        className="mass-logo-node"
      />
    </svg>
  );
}

export default function MASSLogo({
  variant = "full",
  className = "",
}: MASSLogoProps) {
  if (variant === "compact") {
    return (
      <span
        className={`mass-logo mass-logo-compact ${className}`.trim()}
        aria-label="MASS"
      >
        <MASSMark />
      </span>
    );
  }

  return (
    <span
      className={`mass-logo mass-logo-full ${className}`.trim()}
      aria-label="MASS Multi-Agent Smart System"
    >
      <span className="mass-logo-glyph">
        <MASSMark />
      </span>

      <span className="mass-logo-copy">
        <strong>MASS</strong>

        <small>
          Multi-Agent Smart System
        </small>
      </span>
    </span>
  );
}