import { useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";

interface SlideNavProps {
  current: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  onGoTo: (i: number) => void;
}

function NavButton({
  onClick,
  disabled,
  children,
  ariaLabel,
}: {
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
  ariaLabel: string;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: "32px",
        height: "32px",
        borderRadius: "50%",
        border: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: disabled ? "default" : "pointer",
        background: disabled ? "transparent" : hovered ? "rgba(13,43,78,0.12)" : "transparent",
        color: disabled ? "rgba(13,43,78,0.15)" : "#0D2B4E",
        transition: "background 0.15s ease",
        flexShrink: 0,
      }}
    >
      {children}
    </button>
  );
}

export function SlideNav({ current, total, onPrev, onNext, onGoTo }: SlideNavProps) {
  const [hoveredDot, setHoveredDot] = useState<number | null>(null);
  const [restartHovered, setRestartHovered] = useState(false);
  const isLast = current === total - 1;

  return (
    <div
      style={{
        position: "absolute",
        bottom: "20px",
        left: "252px",
        right: 0,
        display: "flex",
        justifyContent: "center",
        zIndex: 50,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          background: "rgba(255,255,255,0.88)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(13,43,78,0.1)",
          borderRadius: "999px",
          padding: "6px 10px",
          boxShadow: "0 4px 20px rgba(13,43,78,0.1)",
        }}
      >
        {/* Left arrow — hidden on first slide */}
        {current > 0 ? (
          <NavButton onClick={onPrev} ariaLabel="Slide anterior">
            <ChevronLeft size={16} strokeWidth={2} />
          </NavButton>
        ) : (
          <div style={{ width: "32px" }} />
        )}

        {/* Dots */}
        <div style={{ display: "flex", alignItems: "center", gap: "5px", padding: "0 4px" }}>
          {Array.from({ length: total }).map((_, i) => (
            <button
              key={i}
              onClick={() => onGoTo(i)}
              onMouseEnter={() => setHoveredDot(i)}
              onMouseLeave={() => setHoveredDot(null)}
              aria-label={`Slide ${i + 1}`}
              style={{
                width: i === current ? "20px" : hoveredDot === i ? "10px" : "6px",
                height: "6px",
                borderRadius: "3px",
                background: i === current ? "#0D2B4E" : hoveredDot === i ? "rgba(13,43,78,0.4)" : "rgba(13,43,78,0.2)",
                border: "none",
                padding: 0,
                cursor: "pointer",
                transition: "width 0.22s ease, background 0.15s ease",
              }}
            />
          ))}
        </div>

        {/* Right: next arrow or restart button */}
        {isLast ? (
          <button
            onClick={() => onGoTo(0)}
            onMouseEnter={() => setRestartHovered(true)}
            onMouseLeave={() => setRestartHovered(false)}
            aria-label="Voltar ao início"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              padding: "5px 12px",
              borderRadius: "999px",
              border: "1px solid rgba(13,43,78,0.2)",
              background: restartHovered ? "#0D2B4E" : "rgba(13,43,78,0.06)",
              color: restartHovered ? "#fff" : "#0D2B4E",
              fontSize: "11px",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.18s ease",
              whiteSpace: "nowrap",
            }}
          >
            <RotateCcw size={12} strokeWidth={2} />
            Voltar ao início
          </button>
        ) : (
          <NavButton onClick={onNext} ariaLabel="Próximo slide">
            <ChevronRight size={16} strokeWidth={2} />
          </NavButton>
        )}
      </div>
    </div>
  );
}
