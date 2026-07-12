import { Search, MapPin, Bed, Heart, Menu, Phone, ChevronDown } from "lucide-react";

interface Props { slideNum: number; total: number }

const imoveis = [
  {
    title: "Casa em Alphaville",
    price: "R$ 1.850.000",
    location: "Barueri, SP",
    beds: 4,
    area: "320 m²",
    img: "https://images.unsplash.com/photo-1760067537293-6b30141d6a52?w=360&h=200&fit=crop&auto=format",
    tag: "Destaque",
  },
  {
    title: "Apto Vista Panorâmica",
    price: "R$ 920.000",
    location: "Florianópolis, SC",
    beds: 3,
    area: "118 m²",
    img: "https://images.unsplash.com/photo-1760067537524-a0c0703d9721?w=360&h=200&fit=crop&auto=format",
    tag: "Novo",
  },
  {
    title: "Cobertura Duplex",
    price: "R$ 2.100.000",
    location: "São Paulo, SP",
    beds: 3,
    area: "210 m²",
    img: "https://images.unsplash.com/photo-1760067538022-8ef8739b1b18?w=360&h=200&fit=crop&auto=format",
    tag: "Exclusivo",
  },
];

export function SlideHomepage({ slideNum, total }: Props) {
  return (
    <div className="size-full flex" style={{ background: "#EDF0F5" }}>
      {/* Left navy panel */}
      <div style={{
        width: "252px", flexShrink: 0, background: "#0D2B4E",
        padding: "44px 32px", display: "flex", flexDirection: "column", justifyContent: "space-between",
      }}>
        <div>
          <span style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.2em", color: "#5A8AB0", textTransform: "uppercase", marginBottom: "28px", display: "block" }}>
            Página Principal
          </span>
          <h1 style={{ fontSize: "clamp(20px, 2.2vw, 26px)", fontWeight: 800, color: "#FFFFFF", letterSpacing: "-0.025em", lineHeight: 1.2, marginBottom: "20px" }}>
            Home do Site
          </h1>
          <p style={{ fontSize: "13px", color: "#7A9BB5", lineHeight: 1.65 }}>
            A primeira página que o visitante vê — com busca, destaques e chamada para ação.
          </p>
        </div>
        <span style={{ fontSize: "11px", color: "#2A5070", letterSpacing: "0.1em", fontWeight: 600 }}>
          {String(slideNum).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>

      {/* Right: website mockup */}
      <div style={{ flex: 1, padding: "20px 24px 48px", display: "flex", flexDirection: "column", gap: "0", overflow: "hidden" }}>
        {/* Browser chrome */}
        <div style={{
          background: "#E2E5EA", borderRadius: "8px 8px 0 0",
          padding: "8px 12px", display: "flex", alignItems: "center", gap: "6px",
          borderBottom: "1px solid #CDD2D9",
        }}>
          <div style={{ display: "flex", gap: "5px" }}>
            {["#FF5F57", "#FFBD2E", "#28C840"].map(c => (
              <div key={c} style={{ width: "8px", height: "8px", borderRadius: "50%", background: c }} />
            ))}
          </div>
          <div style={{
            flex: 1, background: "#FFFFFF", borderRadius: "4px",
            padding: "3px 10px", fontSize: "10px", color: "#888",
            border: "1px solid #D0D5DC", marginLeft: "8px",
          }}>
            www.suaimobiliaria.com.br
          </div>
        </div>

        {/* Site content */}
        <div style={{
          flex: 1, background: "#FFFFFF", borderRadius: "0 0 8px 8px",
          overflow: "hidden", display: "flex", flexDirection: "column",
          boxShadow: "0 8px 32px rgba(13,43,78,0.12)",
        }}>
          {/* Nav */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "10px 20px", borderBottom: "1px solid #F0F0F0", background: "#FFFFFF",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <div style={{ width: "22px", height: "22px", borderRadius: "5px", background: "#0D2B4E", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "#fff", fontSize: "9px", fontWeight: 800 }}>IM</span>
              </div>
              <span style={{ fontSize: "12px", fontWeight: 800, color: "#0D2B4E" }}>Sua Imobiliária</span>
            </div>
            <div style={{ display: "flex", gap: "16px" }}>
              {["Comprar", "Alugar", "Lançamentos", "Contato"].map(item => (
                <span key={item} style={{ fontSize: "10px", color: "#555", fontWeight: 500, cursor: "pointer" }}>{item}</span>
              ))}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button style={{ padding: "4px 10px", fontSize: "10px", fontWeight: 600, color: "#0D2B4E", background: "#EDF1F7", border: "1px solid #D0DCE8", borderRadius: "4px", cursor: "pointer" }}>
                Entrar
              </button>
              <button style={{ padding: "4px 10px", fontSize: "10px", fontWeight: 600, color: "#fff", background: "#0D2B4E", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                <Phone size={9} style={{ display: "inline", marginRight: "4px" }} strokeWidth={2} />
                Contato
              </button>
            </div>
          </div>

          {/* Hero section */}
          <div style={{ position: "relative", height: "130px", overflow: "hidden", flexShrink: 0 }}>
            <img
              src="https://images.unsplash.com/photo-1544989163-df6cdad98651?w=1000&h=200&fit=crop&auto=format"
              alt="Hero"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
            <div style={{ position: "absolute", inset: 0, background: "rgba(13,43,78,0.55)" }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 24px", gap: "10px" }}>
              <h2 style={{ color: "#fff", fontSize: "16px", fontWeight: 800, letterSpacing: "-0.02em", textAlign: "center", margin: 0 }}>
                Encontre o Imóvel dos Seus Sonhos
              </h2>
              {/* Search bar */}
              <div style={{ display: "flex", background: "#fff", borderRadius: "5px", overflow: "hidden", width: "100%", maxWidth: "480px", boxShadow: "0 4px 16px rgba(0,0,0,0.15)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "5px", flex: 1, padding: "7px 12px", borderRight: "1px solid #EEE" }}>
                  <MapPin size={11} style={{ color: "#AAA" }} strokeWidth={1.5} />
                  <span style={{ fontSize: "10px", color: "#BBB" }}>Cidade ou bairro</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "5px", padding: "7px 12px", borderRight: "1px solid #EEE" }}>
                  <ChevronDown size={11} style={{ color: "#AAA" }} strokeWidth={1.5} />
                  <span style={{ fontSize: "10px", color: "#BBB" }}>Tipo</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "5px", padding: "7px 12px", borderRight: "1px solid #EEE" }}>
                  <Bed size={11} style={{ color: "#AAA" }} strokeWidth={1.5} />
                  <span style={{ fontSize: "10px", color: "#BBB" }}>Quartos</span>
                </div>
                <button style={{ background: "#0D2B4E", color: "#fff", border: "none", padding: "7px 16px", fontSize: "10px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
                  <Search size={10} strokeWidth={2} />
                  Buscar
                </button>
              </div>
            </div>
          </div>

          {/* Property cards */}
          <div style={{ flex: 1, padding: "14px 18px", overflow: "hidden" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
              <p style={{ fontSize: "12px", fontWeight: 700, color: "#111" }}>Imóveis em Destaque</p>
              <span style={{ fontSize: "10px", color: "#0D2B4E", fontWeight: 600, cursor: "pointer" }}>Ver todos →</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
              {imoveis.map((im) => (
                <div key={im.title} style={{ background: "#FFFFFF", border: "1px solid #EEEEEE", borderRadius: "6px", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                  <div style={{ position: "relative", height: "70px" }}>
                    <img src={im.img} alt={im.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    <span style={{ position: "absolute", top: "5px", left: "5px", background: "#0D2B4E", color: "#fff", fontSize: "8px", fontWeight: 700, padding: "2px 5px", borderRadius: "2px" }}>{im.tag}</span>
                    <button style={{ position: "absolute", top: "5px", right: "5px", background: "rgba(255,255,255,0.9)", border: "none", borderRadius: "50%", width: "18px", height: "18px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                      <Heart size={9} style={{ color: "#888" }} strokeWidth={1.5} />
                    </button>
                  </div>
                  <div style={{ padding: "7px 8px" }}>
                    <p style={{ fontSize: "10px", fontWeight: 700, color: "#111", marginBottom: "3px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{im.title}</p>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
                        <MapPin size={8} style={{ color: "#BBB" }} strokeWidth={1.5} />
                        <span style={{ fontSize: "9px", color: "#888" }}>{im.location}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
                        <Bed size={8} style={{ color: "#BBB" }} strokeWidth={1.5} />
                        <span style={{ fontSize: "9px", color: "#888" }}>{im.beds} qts</span>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{ fontSize: "11px", fontWeight: 800, color: "#0D2B4E" }}>{im.price}</span>
                      <span style={{ fontSize: "8px", color: "#AAA" }}>{im.area}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
