export function BrowserMockup({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", borderRadius: "8px", overflow: "hidden", boxShadow: "0 8px 40px rgba(13,43,78,0.14)" }}>
      <div style={{ background: "#E2E5EA", padding: "7px 12px", display: "flex", alignItems: "center", gap: "6px", flexShrink: 0, borderBottom: "1px solid #CDD2D9" }}>
        <div style={{ display: "flex", gap: "4px" }}>
          {["#FF5F57", "#FFBD2E", "#28C840"].map(c => (
            <div key={c} style={{ width: "7px", height: "7px", borderRadius: "50%", background: c }} />
          ))}
        </div>
        <div style={{ flex: 1, background: "#fff", borderRadius: "3px", padding: "3px 10px", fontSize: "10px", color: "#999", border: "1px solid #D0D5DC", marginLeft: "6px", letterSpacing: "0.01em" }}>
          {url}
        </div>
      </div>
      <div style={{ flex: 1, background: "#fff", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        {children}
      </div>
    </div>
  );
}

export function SiteNav({ active }: { active?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 16px", borderBottom: "1px solid #F0F2F5", background: "#fff", flexShrink: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
        <div style={{ width: "20px", height: "20px", borderRadius: "4px", background: "#0D2B4E", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: "#fff", fontSize: "8px", fontWeight: 800 }}>IM</span>
        </div>
        <span style={{ fontSize: "11px", fontWeight: 800, color: "#0D2B4E" }}>Sua Imobiliária</span>
      </div>
      <div style={{ display: "flex", gap: "14px" }}>
        {["Comprar", "Alugar", "Lançamentos", "Contato"].map(item => (
          <span key={item} style={{ fontSize: "9px", color: item === active ? "#0D2B4E" : "#777", fontWeight: item === active ? 700 : 400, borderBottom: item === active ? "1px solid #0D2B4E" : "none", paddingBottom: "1px" }}>{item}</span>
        ))}
      </div>
      <div style={{ display: "flex", gap: "6px" }}>
        <button style={{ padding: "3px 8px", fontSize: "9px", fontWeight: 600, color: "#0D2B4E", background: "#EDF1F7", border: "1px solid #D0DCE8", borderRadius: "3px", cursor: "pointer" }}>Entrar</button>
        <button style={{ padding: "3px 8px", fontSize: "9px", fontWeight: 600, color: "#fff", background: "#0D2B4E", border: "none", borderRadius: "3px", cursor: "pointer" }}>Fale conosco</button>
      </div>
    </div>
  );
}
