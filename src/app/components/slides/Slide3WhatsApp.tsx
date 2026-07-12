import { MessageCircle, MapPin, Bed, Maximize, Heart, Share2, ChevronLeft, ChevronRight } from "lucide-react";
import { SlideLayout } from "../SlideLayout";
import { BrowserMockup, SiteNav } from "../BrowserMockup";

interface Props { slideNum: number; total: number }

export function Slide3WhatsApp({ slideNum, total }: Props) {
  return (
    <SlideLayout slideNum={slideNum} total={total} label="Integração com WhatsApp" title="Página do Imóvel" description="Botão direto no anúncio. O visitante cai numa conversa com a mensagem pronta e direcionada ao corretor.">
      <BrowserMockup url="www.suaimobiliaria.com.br/imoveis/casa-alphaville">
        <SiteNav active="Comprar" />

        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 280px", overflow: "hidden" }}>

          {/* Left: property detail */}
          <div style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
            {/* Photo */}
            <div style={{ position: "relative", height: "160px", flexShrink: 0, background: "#E8EDF2" }}>
              <img src="https://images.unsplash.com/photo-1760067537293-6b30141d6a52?w=700&h=220&fit=crop&auto=format" alt="Casa" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              <div style={{ position: "absolute", bottom: "8px", right: "8px", display: "flex", gap: "4px" }}>
                {[Share2, Heart].map((Icon, i) => (
                  <button key={i} style={{ width: "22px", height: "22px", borderRadius: "50%", background: "rgba(255,255,255,0.9)", border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                    <Icon size={10} strokeWidth={1.5} style={{ color: "#555" }} />
                  </button>
                ))}
              </div>
              {/* Thumbnail strip */}
              <div style={{ position: "absolute", bottom: "8px", left: "8px", display: "flex", gap: "3px" }}>
                {[1, 2, 3].map(i => (
                  <div key={i} style={{ width: "24px", height: "18px", borderRadius: "2px", background: i === 1 ? "#0D2B4E" : "rgba(255,255,255,0.5)", border: i === 1 ? "1px solid #fff" : "none" }} />
                ))}
                <span style={{ fontSize: "8px", color: "#fff", background: "rgba(0,0,0,0.5)", borderRadius: "2px", padding: "1px 4px", alignSelf: "center" }}>+14</span>
              </div>
            </div>

            {/* Details */}
            <div style={{ padding: "10px 14px", flex: 1 }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "6px" }}>
                <div>
                  <p style={{ fontSize: "13px", fontWeight: 800, color: "#111", marginBottom: "2px" }}>Casa em Alphaville</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                    <MapPin size={9} strokeWidth={1.5} style={{ color: "#AAA" }} />
                    <span style={{ fontSize: "9px", color: "#888" }}>Alphaville 5, Barueri — SP</span>
                  </div>
                </div>
                <span style={{ fontSize: "8px", fontWeight: 600, background: "#EDF1F7", color: "#0D2B4E", padding: "2px 7px", borderRadius: "3px" }}>DESTAQUE</span>
              </div>

              <div style={{ display: "flex", gap: "12px", marginBottom: "8px" }}>
                {[{ icon: Bed, label: "4 Quartos" }, { icon: Maximize, label: "320 m²" }].map(({ icon: Icon, label }) => (
                  <div key={label} style={{ display: "flex", alignItems: "center", gap: "4px", padding: "4px 8px", background: "#F4F6FA", borderRadius: "4px", border: "1px solid #E8ECF2" }}>
                    <Icon size={9} strokeWidth={1.5} style={{ color: "#0D2B4E" }} />
                    <span style={{ fontSize: "9px", color: "#333", fontWeight: 500 }}>{label}</span>
                  </div>
                ))}
              </div>

              <p style={{ fontSize: "9px", color: "#888", lineHeight: 1.6 }}>
                Linda casa com 4 suítes, sala ampla, piscina e jardim. Condomínio fechado com segurança 24h, clube e área de lazer completa. Excelente localização.
              </p>
            </div>
          </div>

          {/* Right: price + WhatsApp */}
          <div style={{ borderLeft: "1px solid #F0F0F0", padding: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ padding: "12px", background: "#F9FAFB", borderRadius: "6px", border: "1px solid #EEF0F5" }}>
              <p style={{ fontSize: "9px", color: "#AAA", marginBottom: "3px" }}>Valor</p>
              <p style={{ fontSize: "18px", fontWeight: 800, color: "#0D2B4E", letterSpacing: "-0.02em" }}>R$ 1.850.000</p>
              <p style={{ fontSize: "9px", color: "#888", marginTop: "2px" }}>ou consulte condições</p>
            </div>

            {/* Broker */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px", background: "#F9FAFB", borderRadius: "5px", border: "1px solid #EEF0F5" }}>
              <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#EDF1F7", color: "#0D2B4E", fontSize: "9px", fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>AL</div>
              <div>
                <p style={{ fontSize: "10px", fontWeight: 700, color: "#111" }}>Ana Lima</p>
                <p style={{ fontSize: "8px", color: "#AAA" }}>CRECI 12.345-F</p>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <button style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", padding: "10px", background: "#25D366", color: "#fff", borderRadius: "5px", border: "none", fontSize: "11px", fontWeight: 700, cursor: "pointer" }}>
              <MessageCircle size={14} strokeWidth={2} />
              Falar pelo WhatsApp
            </button>

            {/* Chat bubble preview */}
            <div style={{ background: "#F0FDF4", border: "1px solid #D1FAE5", borderRadius: "4px 8px 8px 8px", padding: "8px 10px" }}>
              <p style={{ fontSize: "8px", color: "#AAA", marginBottom: "4px", letterSpacing: "0.08em", textTransform: "uppercase" }}>Mensagem automática</p>
              <p style={{ fontSize: "9px", color: "#1F4B2E", lineHeight: 1.55 }}>
                Olá! Tenho interesse no imóvel <strong>Casa em Alphaville</strong> em <strong>Barueri, SP</strong>. Gostaria de mais informações.
              </p>
            </div>

            <button style={{ width: "100%", padding: "8px", background: "#fff", color: "#0D2B4E", borderRadius: "5px", border: "1px solid #DDE2EA", fontSize: "10px", fontWeight: 600, cursor: "pointer" }}>
              Agendar visita
            </button>
          </div>
        </div>
      </BrowserMockup>
    </SlideLayout>
  );
}
