import { useState } from "react";
import { Home, Eye, MessageCircle, Star, Plus, MapPin, Bed, Clock, CheckCircle, AlertCircle, ChevronRight, Phone } from "lucide-react";
import { SlideLayout } from "../SlideLayout";
import { BrowserMockup } from "../BrowserMockup";

interface Props { slideNum: number; total: number }

const meusImoveis = [
  { title: "Casa em Alphaville", price: "R$ 1.850.000", status: "Ativo", views: 312, location: "Barueri, SP", img: "https://images.unsplash.com/photo-1760067537293-6b30141d6a52?w=120&h=70&fit=crop&auto=format" },
  { title: "Cobertura Duplex", price: "R$ 2.100.000", status: "Pausado", views: 74, location: "São Paulo, SP", img: "https://images.unsplash.com/photo-1760067538022-8ef8739b1b18?w=120&h=70&fit=crop&auto=format" },
  { title: "Casa Condomínio Verde", price: "R$ 680.000", status: "Vendido", views: 880, location: "Campinas, SP", img: "https://images.unsplash.com/photo-1544989163-df6cdad98651?w=120&h=70&fit=crop&auto=format" },
];

const meusLeads = [
  { nome: "Fernanda Souza", imovel: "Casa em Alphaville", canal: "WhatsApp", hora: "14:32", novo: true },
  { nome: "Ricardo Teles", imovel: "Cobertura Duplex", canal: "Site", hora: "11:15", novo: true },
  { nome: "Mariana Costa", imovel: "Casa Condomínio Verde", canal: "WhatsApp", hora: "Ontem", novo: false },
];

const statusStyle: Record<string, { bg: string; text: string }> = {
  Ativo:   { bg: "#F0FDF4", text: "#15803D" },
  Pausado: { bg: "#FEF9EC", text: "#D97706" },
  Vendido: { bg: "#EEF2FF", text: "#4338CA" },
};

export function Slide5Corretores({ slideNum, total }: Props) {
  const [tab, setTab] = useState<"imoveis" | "leads">("imoveis");

  return (
    <SlideLayout
      slideNum={slideNum}
      total={total}
      label="Área para Corretores"
      title="Portal do Corretor"
      description="Cada corretor tem seu próprio acesso — gerencia seus imóveis e recebe leads diretamente."
    >
      <BrowserMockup url="www.suaimobiliaria.com.br/corretor/ana-lima">

        {/* Top navbar — corretor style, light */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 16px", borderBottom: "1px solid #F0F2F5", background: "#fff", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <div style={{ width: "20px", height: "20px", borderRadius: "4px", background: "#0D2B4E", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "#fff", fontSize: "8px", fontWeight: 800 }}>IM</span>
            </div>
            <span style={{ fontSize: "11px", fontWeight: 800, color: "#0D2B4E" }}>Sua Imobiliária</span>
            <span style={{ fontSize: "9px", color: "#CCC", margin: "0 4px" }}>/</span>
            <span style={{ fontSize: "9px", color: "#888" }}>Portal do Corretor</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", padding: "4px 10px", background: "#F4F6FA", borderRadius: "999px", border: "1px solid #E8ECF2" }}>
              <div style={{ position: "relative" }}>
                <div style={{ width: "22px", height: "22px", borderRadius: "50%", background: "#EDF1F7", color: "#0D2B4E", fontSize: "8px", fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>AL</div>
                <div style={{ position: "absolute", bottom: 0, right: 0, width: "6px", height: "6px", borderRadius: "50%", background: "#22C55E", border: "1.5px solid #fff" }} />
              </div>
              <div>
                <p style={{ fontSize: "9px", fontWeight: 700, color: "#111", lineHeight: 1 }}>Ana Lima</p>
                <p style={{ fontSize: "7px", color: "#AAA" }}>CRECI 12.345-F</p>
              </div>
            </div>
          </div>
        </div>

        {/* Page body */}
        <div style={{ flex: 1, background: "#F7F8FA", padding: "12px 14px", display: "flex", flexDirection: "column", gap: "10px", overflow: "hidden" }}>

          {/* Stats row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px" }}>
            {[
              { icon: Home, label: "Meus Imóveis", value: "18", sub: "3 novos este mês" },
              { icon: Eye, label: "Visualizações", value: "1.240", sub: "+18% esta semana" },
              { icon: MessageCircle, label: "Leads Recebidos", value: "12", sub: "2 novos hoje" },
              { icon: Star, label: "Avaliação Média", value: "4.9", sub: "34 avaliações" },
            ].map(({ icon: Icon, label, value, sub }) => (
              <div key={label} style={{ background: "#fff", border: "1px solid #E8ECF2", borderRadius: "6px", padding: "9px 11px", boxShadow: "0 2px 6px rgba(13,43,78,0.05)" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "5px" }}>
                  <span style={{ fontSize: "8px", color: "#888" }}>{label}</span>
                  <Icon size={10} strokeWidth={1.5} style={{ color: "#CCC" }} />
                </div>
                <p style={{ fontSize: "16px", fontWeight: 800, color: "#0D2B4E", lineHeight: 1, marginBottom: "2px" }}>{value}</p>
                <p style={{ fontSize: "8px", color: "#15803D", fontWeight: 600 }}>{sub}</p>
              </div>
            ))}
          </div>

          {/* Tabs + content */}
          <div style={{ background: "#fff", border: "1px solid #E8ECF2", borderRadius: "6px", flex: 1, minHeight: 0, display: "flex", flexDirection: "column", overflow: "hidden", boxShadow: "0 2px 6px rgba(13,43,78,0.05)" }}>

            {/* Tab bar */}
            <div style={{ display: "flex", borderBottom: "1px solid #F0F2F5", padding: "0 12px", flexShrink: 0 }}>
              {([["imoveis", "Meus Imóveis"], ["leads", "Meus Leads"]] as const).map(([key, label]) => (
                <button key={key} onClick={() => setTab(key)} style={{ padding: "9px 14px", fontSize: "10px", fontWeight: 600, background: "none", border: "none", cursor: "pointer", color: tab === key ? "#0D2B4E" : "#AAA", borderBottom: tab === key ? "2px solid #0D2B4E" : "2px solid transparent", marginBottom: "-1px", transition: "color 0.15s" }}>
                  {label}
                </button>
              ))}
              <button style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "4px", padding: "6px 10px", background: "#0D2B4E", border: "none", borderRadius: "4px", cursor: "pointer", alignSelf: "center" }}>
                <Plus size={9} strokeWidth={2} style={{ color: "#fff" }} />
                <span style={{ fontSize: "9px", color: "#fff", fontWeight: 600 }}>Novo imóvel</span>
              </button>
            </div>

            {/* Tab: imóveis */}
            {tab === "imoveis" && (
              <div style={{ flex: 1, overflow: "hidden" }}>
                {meusImoveis.map((im, i) => (
                  <div key={im.title} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "9px 12px", borderBottom: i < meusImoveis.length - 1 ? "1px solid #F5F5F7" : "none", background: i % 2 === 0 ? "#fff" : "#FAFBFC" }}>
                    <div style={{ width: "52px", height: "38px", borderRadius: "4px", overflow: "hidden", flexShrink: 0, background: "#E8EDF2" }}>
                      <img src={im.img} alt={im.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: "10px", fontWeight: 600, color: "#111", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{im.title}</p>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
                          <MapPin size={8} strokeWidth={1.5} style={{ color: "#CCC" }} />
                          <span style={{ fontSize: "8px", color: "#888" }}>{im.location}</span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
                          <Eye size={8} strokeWidth={1.5} style={{ color: "#CCC" }} />
                          <span style={{ fontSize: "8px", color: "#888" }}>{im.views} views</span>
                        </div>
                      </div>
                    </div>
                    <span style={{ fontSize: "10px", fontWeight: 700, color: "#0D2B4E" }}>{im.price}</span>
                    <span style={{ fontSize: "8px", fontWeight: 600, padding: "2px 7px", borderRadius: "3px", background: statusStyle[im.status]?.bg, color: statusStyle[im.status]?.text }}>{im.status}</span>
                    <ChevronRight size={12} strokeWidth={1.5} style={{ color: "#DDD" }} />
                  </div>
                ))}
              </div>
            )}

            {/* Tab: leads */}
            {tab === "leads" && (
              <div style={{ flex: 1, overflow: "hidden" }}>
                {meusLeads.map((l, i) => (
                  <div key={l.nome} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "9px 12px", borderBottom: i < meusLeads.length - 1 ? "1px solid #F5F5F7" : "none" }}>
                    <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: l.novo ? "#EDF1F7" : "#F4F4F4", color: l.novo ? "#0D2B4E" : "#AAA", fontSize: "9px", fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, position: "relative" }}>
                      {l.nome.split(" ").map(n => n[0]).join("").slice(0, 2)}
                      {l.novo && <div style={{ position: "absolute", top: 0, right: 0, width: "7px", height: "7px", borderRadius: "50%", background: "#0D2B4E", border: "1.5px solid #fff" }} />}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: "10px", fontWeight: 600, color: "#111" }}>{l.nome}</p>
                      <p style={{ fontSize: "8px", color: "#888", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Interesse em: {l.imovel}</p>
                    </div>
                    <span style={{ fontSize: "8px", color: "#888", background: "#F4F6FA", padding: "2px 6px", borderRadius: "3px", border: "1px solid #E8ECF2" }}>{l.canal}</span>
                    <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
                      <Clock size={8} strokeWidth={1.5} style={{ color: "#CCC" }} />
                      <span style={{ fontSize: "8px", color: "#BBB" }}>{l.hora}</span>
                    </div>
                    <button style={{ display: "flex", alignItems: "center", gap: "3px", padding: "4px 8px", background: "#25D366", border: "none", borderRadius: "3px", cursor: "pointer" }}>
                      <MessageCircle size={9} strokeWidth={2} style={{ color: "#fff" }} />
                      <span style={{ fontSize: "8px", color: "#fff", fontWeight: 600 }}>Responder</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </BrowserMockup>
    </SlideLayout>
  );
}
