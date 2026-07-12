import { useState } from "react";
import { Home, Eye, Phone, Edit2, Trash2, TrendingUp, DollarSign, Bell, Clock, User, CheckCircle, AlertCircle, LayoutDashboard, Settings, LogOut } from "lucide-react";
import { SlideLayout } from "../SlideLayout";
import { BrowserMockup } from "../BrowserMockup";

interface Props { slideNum: number; total: number }

/* ─── Tooltip style ─── */
const TIP: React.CSSProperties = {
  position: "absolute", pointerEvents: "none", background: "#0D2B4E", color: "#fff",
  borderRadius: "5px", padding: "5px 9px", fontSize: "11px", fontWeight: 700,
  whiteSpace: "nowrap", boxShadow: "0 4px 16px rgba(13,43,78,0.3)", zIndex: 30, transform: "translateX(-50%)",
};

function AreaChart({ data, labels, color = "#0D2B4E", height = 80, fmt = (v: number) => v.toLocaleString("pt-BR") }: { data: number[]; labels: string[]; color?: string; height?: number; fmt?: (v: number) => string }) {
  const [hov, setHov] = useState<number | null>(null);
  const PT = { t: 6, b: 20 };
  const chartH = height - PT.t - PT.b;
  const max = Math.max(...data); const min = Math.min(...data); const range = max - min || 1;
  const pts = data.map((v, i) => ({ x: (i / (data.length - 1)) * 100, y: PT.t + chartH - ((v - min) / range) * chartH }));
  const linePath = pts.reduce((acc, p, i) => { if (i === 0) return `M${p.x},${p.y}`; const prev = pts[i-1]; const cx = (prev.x+p.x)/2; return `${acc} C${cx},${prev.y} ${cx},${p.y} ${p.x},${p.y}`; }, "");
  const areaPath = `${linePath} L100,${height-PT.b} L0,${height-PT.b} Z`;
  const gradId = `ag${color.replace(/[^a-z0-9]/gi,"")}p`;
  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => { const r = e.currentTarget.getBoundingClientRect(); setHov(Math.max(0, Math.min(data.length-1, Math.round(((e.clientX-r.left)/r.width)*(data.length-1))))); };
  const ap = hov !== null ? pts[hov] : null;
  return (
    <div style={{ position: "relative", height: `${height}px`, cursor: "crosshair" }} onMouseMove={handleMove} onMouseLeave={() => setHov(null)}>
      {ap && hov !== null && <div style={{ ...TIP, bottom: `${height-ap.y+8}px`, left: `${ap.x}%` }}><span style={{ color: "rgba(255,255,255,0.5)", fontWeight: 400, marginRight: 4 }}>{labels[hov]}</span>{fmt(data[hov])}</div>}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: `${PT.b}px`, display: "flex", justifyContent: "space-between", alignItems: "flex-end", paddingBottom: 1 }}>
        {labels.map((l, i) => <span key={i} style={{ fontSize: "7px", color: hov===i ? color : "#CCC", fontWeight: hov===i ? 700 : 400 }}>{l}</span>)}
      </div>
      <svg viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <defs><linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity="0.15"/><stop offset="100%" stopColor={color} stopOpacity="0"/></linearGradient></defs>
        {[0.33,0.66].map((p,i) => <line key={i} x1={0} y1={PT.t+chartH*(1-p)} x2={100} y2={PT.t+chartH*(1-p)} stroke="#F0F0F0" strokeWidth="0.5"/>)}
        <path d={areaPath} fill={`url(#${gradId})`}/>
        <path d={linePath} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        {ap && <><line x1={ap.x} y1={PT.t} x2={ap.x} y2={height-PT.b} stroke={color} strokeWidth="0.5" strokeDasharray="2,2" strokeOpacity="0.5"/><circle cx={ap.x} cy={ap.y} r="2" fill="#fff" stroke={color} strokeWidth="1.5"/></>}
      </svg>
    </div>
  );
}

const stats = [
  { label: "Imóveis Ativos", value: "48", icon: Home, delta: "+3" },
  { label: "Visitas", value: "1.247", icon: Eye, delta: "+43%" },
  { label: "Contatos", value: "34", icon: Phone, delta: "+8" },
  { label: "Receita Est.", value: "R$148k", icon: DollarSign, delta: "3 fecham." },
];

const imoveis = [
  { title: "Casa em Alphaville", price: "R$ 1.850.000", status: "Ativo", corretor: "Ana Lima", views: 312 },
  { title: "Apto Vista Panorâmica", price: "R$ 920.000", status: "Ativo", corretor: "Carlos Mota", views: 198 },
  { title: "Cobertura Duplex", price: "R$ 2.100.000", status: "Pausado", corretor: "Ana Lima", views: 74 },
  { title: "Studio Centro", price: "R$ 1.800/mês", status: "Ativo", corretor: "Paulo Vaz", views: 421 },
];

const chartData = [
  { mes: "Jan", visitas: 340 }, { mes: "Fev", visitas: 510 }, { mes: "Mar", visitas: 480 },
  { mes: "Abr", visitas: 730 }, { mes: "Mai", visitas: 870 }, { mes: "Jun", visitas: 1247 },
];

const statusColor: Record<string, { bg: string; text: string }> = {
  Ativo:   { bg: "#F0FDF4", text: "#15803D" },
  Pausado: { bg: "#FEF9EC", text: "#D97706" },
};

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Home, label: "Imóveis", active: false },
  { icon: Phone, label: "Contatos", active: false },
  { icon: TrendingUp, label: "Relatórios", active: false },
  { icon: Settings, label: "Configurações", active: false },
];

export function Slide4Painel({ slideNum, total }: Props) {
  return (
    <SlideLayout slideNum={slideNum} total={total} label="Painel Administrativo" title="Dashboard Admin" description="Gestão completa de imóveis, contatos e desempenho — sem precisar de programação.">
      <BrowserMockup url="www.suaimobiliaria.com.br/admin">
        <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>

          {/* Admin sidebar */}
          <div style={{ width: "110px", flexShrink: 0, background: "#0D2B4E", display: "flex", flexDirection: "column", padding: "14px 0" }}>
            <div style={{ padding: "0 12px 14px", borderBottom: "1px solid rgba(255,255,255,0.08)", marginBottom: "8px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                <div style={{ width: "18px", height: "18px", borderRadius: "4px", background: "#4A8FC0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ color: "#fff", fontSize: "7px", fontWeight: 800 }}>IM</span>
                </div>
                <span style={{ fontSize: "9px", fontWeight: 800, color: "#fff" }}>Admin</span>
              </div>
            </div>
            {navItems.map(({ icon: Icon, label, active }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: "6px", padding: "7px 12px", background: active ? "rgba(255,255,255,0.1)" : "transparent", borderLeft: active ? "2px solid #4A8FC0" : "2px solid transparent", cursor: "pointer" }}>
                <Icon size={11} strokeWidth={1.5} style={{ color: active ? "#fff" : "rgba(255,255,255,0.45)" }} />
                <span style={{ fontSize: "9px", color: active ? "#fff" : "rgba(255,255,255,0.45)", fontWeight: active ? 600 : 400 }}>{label}</span>
              </div>
            ))}
            <div style={{ marginTop: "auto", padding: "8px 12px", display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
              <LogOut size={10} strokeWidth={1.5} style={{ color: "rgba(255,255,255,0.3)" }} />
              <span style={{ fontSize: "9px", color: "rgba(255,255,255,0.3)" }}>Sair</span>
            </div>
          </div>

          {/* Main content */}
          <div style={{ flex: 1, background: "#F4F6FA", overflow: "hidden", display: "flex", flexDirection: "column", padding: "12px" }}>

            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
              <div>
                <p style={{ fontSize: "12px", fontWeight: 800, color: "#111" }}>Dashboard</p>
                <p style={{ fontSize: "9px", color: "#AAA" }}>Bem-vindo, Ana Lima</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#EDF1F7", color: "#0D2B4E", fontSize: "8px", fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>AL</div>
              </div>
            </div>

            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "6px", marginBottom: "10px" }}>
              {stats.map(({ label, value, icon: Icon, delta }) => (
                <div key={label} style={{ background: "#fff", border: "1px solid #DDE2EA", borderRadius: "6px", padding: "8px 10px", boxShadow: "0 2px 8px rgba(13,43,78,0.05)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
                    <span style={{ fontSize: "8px", color: "#888" }}>{label}</span>
                    <Icon size={10} strokeWidth={1.5} style={{ color: "#CCC" }} />
                  </div>
                  <p style={{ fontSize: "16px", fontWeight: 800, color: "#0D2B4E", lineHeight: 1 }}>{value}</p>
                  <p style={{ fontSize: "8px", color: "#15803D", fontWeight: 600, marginTop: "2px" }}>{delta}</p>
                </div>
              ))}
            </div>

            {/* Table + Chart */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 140px", gap: "8px", flex: 1, minHeight: 0 }}>
              <div style={{ background: "#fff", border: "1px solid #DDE2EA", borderRadius: "6px", overflow: "hidden" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 90px 56px 50px", gap: "4px", padding: "6px 10px", background: "#FAFBFC", borderBottom: "1px solid #F0F0F0" }}>
                  {["Imóvel", "Valor", "Status", ""].map((h, i) => <span key={i} style={{ fontSize: "8px", fontWeight: 700, color: "#BBB", textTransform: "uppercase", letterSpacing: "0.08em" }}>{h}</span>)}
                </div>
                {imoveis.map((l, i) => (
                  <div key={l.title} style={{ display: "grid", gridTemplateColumns: "1fr 90px 56px 50px", gap: "4px", padding: "6px 10px", alignItems: "center", background: i % 2 === 1 ? "#FAFBFC" : "transparent", borderBottom: i < imoveis.length-1 ? "1px solid #F5F5F5" : "none" }}>
                    <div>
                      <p style={{ fontSize: "9px", fontWeight: 600, color: "#111", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{l.title}</p>
                      <p style={{ fontSize: "7px", color: "#BBB" }}>{l.corretor} · {l.views} views</p>
                    </div>
                    <span style={{ fontSize: "9px", color: "#0D2B4E", fontWeight: 700 }}>{l.price}</span>
                    <span style={{ fontSize: "8px", fontWeight: 600, padding: "1px 5px", borderRadius: "2px", background: statusColor[l.status]?.bg, color: statusColor[l.status]?.text, textAlign: "center" }}>{l.status}</span>
                    <div style={{ display: "flex", gap: "3px" }}>
                      <button style={{ width: "18px", height: "18px", borderRadius: "3px", background: "#F2F4F8", border: "1px solid #E2E6ED", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#555" }}><Edit2 size={8} strokeWidth={1.5}/></button>
                      <button style={{ width: "18px", height: "18px", borderRadius: "3px", background: "#FEF2F2", border: "1px solid #FECACA", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#DC2626" }}><Trash2 size={8} strokeWidth={1.5}/></button>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ background: "#fff", border: "1px solid #DDE2EA", borderRadius: "6px", padding: "10px", boxShadow: "0 2px 8px rgba(13,43,78,0.05)" }}>
                <p style={{ fontSize: "8px", fontWeight: 700, color: "#888", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "2px" }}>Visitas</p>
                <p style={{ fontSize: "14px", fontWeight: 800, color: "#0D2B4E", marginBottom: "8px" }}>1.247</p>
                <AreaChart data={chartData.map(d => d.visitas)} labels={chartData.map(d => d.mes)} height={80} fmt={v => v.toLocaleString("pt-BR")} />
              </div>
            </div>
          </div>
        </div>
      </BrowserMockup>
    </SlideLayout>
  );
}
