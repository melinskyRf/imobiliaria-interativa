import { useState } from "react";
import { Heart, Bell, Eye, MapPin, Bed, Lock, Mail, User, Clock, ChevronRight, Home, Search, LogOut } from "lucide-react";
import { SlideLayout } from "../SlideLayout";
import { BrowserMockup, SiteNav } from "../BrowserMockup";

interface Props { slideNum: number; total: number }

const savedProperties = [
  { title: "Casa em Alphaville", price: "R$ 1.850.000", location: "Barueri, SP", beds: 4, saved: "2 dias atrás", img: "https://images.unsplash.com/photo-1760067537293-6b30141d6a52?w=120&h=80&fit=crop&auto=format" },
  { title: "Apto Vista Panorâmica", price: "R$ 920.000", location: "Florianópolis, SC", beds: 3, saved: "5 dias atrás", img: "https://images.unsplash.com/photo-1760067537524-a0c0703d9721?w=120&h=80&fit=crop&auto=format" },
];

const alerts = ["Casas em Alphaville até R$ 2M", "Aptos 3 quartos em Florianópolis", "Coberturas em São Paulo"];

const clientNav = [
  { icon: Home, label: "Início", active: true },
  { icon: Heart, label: "Favoritos", active: false },
  { icon: Bell, label: "Alertas", active: false },
  { icon: Eye, label: "Histórico", active: false },
  { icon: User, label: "Perfil", active: false },
];

export function Slide9AreaCliente({ slideNum, total }: Props) {
  const [activeAlerts, setActiveAlerts] = useState([true, true, false]);
  const [view, setView] = useState<"login" | "portal">("portal");

  return (
    <SlideLayout slideNum={slideNum} total={total} label="Área do Cliente" title="Portal do Comprador" description="O cliente cria uma conta, salva imóveis favoritos e recebe alertas automáticos de novas oportunidades.">
      <BrowserMockup url="www.suaimobiliaria.com.br/minha-conta">

        {view === "login" ? (
          <>
            <SiteNav />
            <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: "#F4F6FA" }}>
              <div style={{ background: "#fff", border: "1px solid #DDE2EA", borderRadius: "8px", padding: "28px 32px", width: "260px", boxShadow: "0 8px 32px rgba(13,43,78,0.1)" }}>
                <p style={{ fontSize: "14px", fontWeight: 800, color: "#111", marginBottom: "4px" }}>Entrar na conta</p>
                <p style={{ fontSize: "10px", color: "#AAA", marginBottom: "18px" }}>Acesse seus imóveis favoritos e alertas</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "14px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 12px", background: "#F4F6FA", borderRadius: "5px", border: "1px solid #E8ECF2" }}>
                    <Mail size={12} strokeWidth={1.5} style={{ color: "#AAA" }} />
                    <span style={{ fontSize: "11px", color: "#BBB" }}>email@exemplo.com.br</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 12px", background: "#F4F6FA", borderRadius: "5px", border: "1px solid #E8ECF2" }}>
                    <Lock size={12} strokeWidth={1.5} style={{ color: "#AAA" }} />
                    <span style={{ fontSize: "11px", color: "#BBB" }}>••••••••</span>
                  </div>
                </div>
                <button onClick={() => setView("portal")} style={{ width: "100%", padding: "9px", background: "#0D2B4E", color: "#fff", borderRadius: "5px", border: "none", fontSize: "11px", fontWeight: 700, cursor: "pointer", marginBottom: "8px" }}>
                  Entrar
                </button>
                <p style={{ fontSize: "9px", color: "#AAA", textAlign: "center" }}>Não tem conta? <span style={{ color: "#0D2B4E", fontWeight: 600, cursor: "pointer" }}>Cadastre-se grátis</span></p>
              </div>
            </div>
          </>
        ) : (
          <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
            {/* Client sidebar */}
            <div style={{ width: "90px", flexShrink: 0, background: "#0D2B4E", display: "flex", flexDirection: "column", padding: "12px 0" }}>
              <div style={{ padding: "0 10px 12px", borderBottom: "1px solid rgba(255,255,255,0.08)", marginBottom: "6px" }}>
                <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#4A8FC0", color: "#fff", fontSize: "10px", fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 4px" }}>FS</div>
                <p style={{ fontSize: "7px", color: "rgba(255,255,255,0.6)", textAlign: "center" }}>Fernanda S.</p>
              </div>
              {clientNav.map(({ icon: Icon, label, active }) => (
                <div key={label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", padding: "7px 6px", background: active ? "rgba(255,255,255,0.1)" : "transparent", borderLeft: active ? "2px solid #4A8FC0" : "2px solid transparent", cursor: "pointer" }}>
                  <Icon size={12} strokeWidth={1.5} style={{ color: active ? "#fff" : "rgba(255,255,255,0.35)" }} />
                  <span style={{ fontSize: "7px", color: active ? "#fff" : "rgba(255,255,255,0.35)", fontWeight: active ? 600 : 400, textAlign: "center" }}>{label}</span>
                </div>
              ))}
              <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", padding: "6px", cursor: "pointer" }} onClick={() => setView("login")}>
                <LogOut size={10} strokeWidth={1.5} style={{ color: "rgba(255,255,255,0.2)" }} />
                <span style={{ fontSize: "7px", color: "rgba(255,255,255,0.2)" }}>Sair</span>
              </div>
            </div>

            {/* Main portal */}
            <div style={{ flex: 1, background: "#F4F6FA", padding: "10px", overflow: "hidden", display: "flex", flexDirection: "column", gap: "8px" }}>
              <p style={{ fontSize: "11px", fontWeight: 800, color: "#111" }}>Olá, Fernanda 👋</p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", flex: 1, minHeight: 0 }}>
                {/* Favorites */}
                <div style={{ background: "#fff", border: "1px solid #DDE2EA", borderRadius: "6px", padding: "10px", overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "0 2px 8px rgba(13,43,78,0.05)" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <Heart size={11} strokeWidth={1.5} style={{ color: "#0D2B4E" }} />
                      <p style={{ fontSize: "9px", fontWeight: 700, color: "#111" }}>Favoritos</p>
                    </div>
                    <span style={{ fontSize: "8px", color: "#0D2B4E", fontWeight: 600, cursor: "pointer" }}>Ver todos</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", flex: 1 }}>
                    {savedProperties.map((p, i) => (
                      <div key={i} style={{ display: "flex", gap: "8px", padding: "7px", background: "#F9FAFB", borderRadius: "4px", border: "1px solid #EEF0F5" }}>
                        <div style={{ width: "52px", height: "38px", borderRadius: "3px", overflow: "hidden", flexShrink: 0, background: "#E8EDF2" }}>
                          <img src={p.img} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <p style={{ fontSize: "9px", fontWeight: 600, color: "#111", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.title}</p>
                          <div style={{ display: "flex", gap: "6px" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
                              <MapPin size={7} strokeWidth={1.5} style={{ color: "#CCC" }} />
                              <span style={{ fontSize: "7px", color: "#888" }}>{p.location}</span>
                            </div>
                            <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
                              <Bed size={7} strokeWidth={1.5} style={{ color: "#CCC" }} />
                              <span style={{ fontSize: "7px", color: "#888" }}>{p.beds}q</span>
                            </div>
                          </div>
                          <p style={{ fontSize: "9px", fontWeight: 800, color: "#0D2B4E" }}>{p.price}</p>
                        </div>
                        <ChevronRight size={10} strokeWidth={1.5} style={{ color: "#DDD", flexShrink: 0, alignSelf: "center" }} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Alerts + history */}
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <div style={{ background: "#fff", border: "1px solid #DDE2EA", borderRadius: "6px", padding: "10px", boxShadow: "0 2px 8px rgba(13,43,78,0.05)", flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "8px" }}>
                      <Bell size={11} strokeWidth={1.5} style={{ color: "#0D2B4E" }} />
                      <p style={{ fontSize: "9px", fontWeight: 700, color: "#111" }}>Alertas de Imóveis</p>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                      {alerts.map((a, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "center", gap: "6px", padding: "5px 7px", background: "#F9FAFB", borderRadius: "3px", border: "1px solid #EEF0F5" }}>
                          <button onClick={() => setActiveAlerts(prev => prev.map((v, j) => j === i ? !v : v))} style={{ width: "24px", height: "14px", borderRadius: "7px", border: "none", cursor: "pointer", background: activeAlerts[i] ? "#0D2B4E" : "#DDE2EA", position: "relative", flexShrink: 0, transition: "background 0.15s" }}>
                            <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#fff", position: "absolute", top: "2px", left: activeAlerts[i] ? "12px" : "2px", transition: "left 0.15s" }} />
                          </button>
                          <span style={{ fontSize: "8px", color: activeAlerts[i] ? "#111" : "#BBB", flex: 1, transition: "color 0.15s" }}>{a}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{ background: "#fff", border: "1px solid #DDE2EA", borderRadius: "6px", padding: "10px", boxShadow: "0 2px 8px rgba(13,43,78,0.05)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "7px" }}>
                      <Eye size={11} strokeWidth={1.5} style={{ color: "#0D2B4E" }} />
                      <p style={{ fontSize: "9px", fontWeight: 700, color: "#111" }}>Vistos Recentemente</p>
                    </div>
                    {[{ title: "Cobertura Duplex — SP", time: "Hoje, 10:24" }, { title: "Studio Centro — SP", time: "Ontem, 18:05" }].map((h, i) => (
                      <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", borderBottom: i === 0 ? "1px solid #F5F5F5" : "none" }}>
                        <span style={{ fontSize: "9px", color: "#444" }}>{h.title}</span>
                        <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
                          <Clock size={8} style={{ color: "#CCC" }} />
                          <span style={{ fontSize: "8px", color: "#BBB" }}>{h.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </BrowserMockup>
    </SlideLayout>
  );
}
