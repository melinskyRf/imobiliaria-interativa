interface SlideLayoutProps {
  slideNum: number;
  total: number;
  label: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function SlideLayout({ slideNum, total, label, title, description, children }: SlideLayoutProps) {
  return (
    <div className="size-full flex">
      {/* Dark left panel */}
      <div
        style={{
          width: "252px",
          flexShrink: 0,
          background: "#0D2B4E",
          padding: "44px 32px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <span
            style={{
              display: "inline-block",
              fontSize: "9px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: "#5A8AB0",
              textTransform: "uppercase",
              marginBottom: "28px",
            }}
          >
            {label}
          </span>
          <h1
            style={{
              fontSize: "clamp(20px, 2.2vw, 26px)",
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: "-0.025em",
              lineHeight: 1.2,
              marginBottom: description ? "20px" : 0,
            }}
          >
            {title}
          </h1>
          {description && (
            <p
              style={{
                fontSize: "13px",
                color: "#7A9BB5",
                lineHeight: 1.65,
              }}
            >
              {description}
            </p>
          )}
        </div>

        <span
          style={{
            fontSize: "11px",
            color: "#2A5070",
            letterSpacing: "0.1em",
            fontWeight: 600,
          }}
        >
          {String(slideNum).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>

      {/* Content area */}
      <div
        style={{
          flex: 1,
          background: "#EDF0F5",
          padding: "36px 44px 60px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {children}
      </div>
    </div>
  );
}
