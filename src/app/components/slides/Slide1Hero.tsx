interface Props { slideNum: number; total: number }

const features = [
  { label: "Busca de Imóveis" },
  { label: "WhatsApp Integrado" },
  { label: "Painel Administrativo" },
  { label: "Portal dos Corretores" },
  { label: "Área do Cliente" },
  { label: "SEO & Google" },
  { label: "Mapa Interativo" },
  { label: "Simulador de Financiamento" },
  { label: "Comparação de Imóveis" },
  { label: "Blog / Conteúdo" },
];

export function Slide1Hero({ slideNum, total }: Props) {
  return (
    <div className="size-full flex">
      {/* Left — navy hero panel */}
      <div
        style={{
          width: "48%",
          background: "#0D2B4E",
          padding: "56px 52px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          <span
            style={{
              fontSize: "9px",
              fontWeight: 700,
              letterSpacing: "0.22em",
              color: "#5A8AB0",
              textTransform: "uppercase",
              display: "block",
              marginBottom: "48px",
            }}
          >
            Proposta Comercial
          </span>

          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "24px" }}>
            <div style={{ width: "28px", height: "3px", background: "#4A8FC0", borderRadius: "2px" }} />
            <span style={{
              fontSize: "9px", fontWeight: 600, letterSpacing: "0.13em",
              color: "#4A8FC0", textTransform: "uppercase",
              background: "rgba(74,143,192,0.1)",
              border: "1px solid rgba(74,143,192,0.22)",
              padding: "3px 8px", borderRadius: "3px",
            }}>
              Meramente ilustrativo
            </span>
          </div>

          <h1
            style={{
              fontSize: "clamp(32px, 4.5vw, 48px)",
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: "-0.035em",
              lineHeight: 1.05,
              marginBottom: "20px",
            }}
          >
            Site{" "}
            <span style={{ color: "#4A8FC0" }}>Imobiliária</span>
          </h1>

          <p
            style={{
              fontSize: "15px",
              color: "#7A9BB5",
              lineHeight: 1.7,
              maxWidth: "36ch",
              marginBottom: "40px",
            }}
          >
            Da captação ao fechamento, uma plataforma completa para imobiliárias crescerem online.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 12px" }}>
            {features.map(({ label }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                <div style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#4A8FC0", flexShrink: 0 }} />
                <span style={{ fontSize: "11px", color: "#A8C4D8", fontWeight: 500 }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{
            padding: "10px 14px",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "6px",
          }}>
            <p style={{ fontSize: "10px", color: "#7A9BB5", lineHeight: 1.6 }}>
              Este material é{" "}
              <span style={{ color: "#A8C4D8", fontWeight: 600 }}>meramente ilustrativo</span>{" "}
              e serve como base de referência. Todos os elementos — cores, textos, funcionalidades e layout — podem ser{" "}
              <span style={{ color: "#A8C4D8", fontWeight: 600 }}>personalizados conforme a necessidade do cliente</span>.
            </p>
          </div>
          <span style={{ fontSize: "11px", color: "#2A5070", letterSpacing: "0.1em", fontWeight: 600 }}>
            {String(slideNum).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Right — image */}
      <div
        style={{
          flex: 1,
          background: "#EDF0F5",
          padding: "0",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1760067537293-6b30141d6a52?w=900&h=700&fit=crop&auto=format"
          alt="Imóvel moderno"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, rgba(13,43,78,0.25) 0%, transparent 60%)",
          }}
        />
      </div>
    </div>
  );
}
