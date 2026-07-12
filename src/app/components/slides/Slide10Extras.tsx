import { Map, Calculator, GitCompare, Mail, BookOpen, Smartphone, Star, Zap } from "lucide-react";
import { SlideLayout } from "../SlideLayout";

interface Props { slideNum: number; total: number }

const paginas = [
  {
    icon: Calculator,
    title: "Simulador de Financiamento",
    desc: "O visitante simula o valor da parcela diretamente no anúncio, com taxa de juros e prazo configuráveis.",
    badge: "Converte mais",
    badgeColor: "#15803D",
    badgeBg: "#F0FDF4",
  },
  {
    icon: Map,
    title: "Mapa Interativo",
    desc: "Busca por imóveis diretamente no mapa. O visitante arrasta, zoom e clica nos pins para ver os detalhes.",
    badge: "Diferencial",
    badgeColor: "#4338CA",
    badgeBg: "#EEF2FF",
  },
  {
    icon: GitCompare,
    title: "Comparação de Imóveis",
    desc: "O cliente seleciona até 3 imóveis e compara lado a lado: preço, metragem, quartos e localização.",
    badge: "UX avançada",
    badgeColor: "#0D2B4E",
    badgeBg: "#EDF1F7",
  },
  {
    icon: Mail,
    title: "Alertas por E-mail",
    desc: "Novos imóveis que batem com o perfil do cliente são enviados automaticamente por e-mail ou WhatsApp.",
    badge: "Automático",
    badgeColor: "#D97706",
    badgeBg: "#FEF9EC",
  },
  {
    icon: BookOpen,
    title: "Blog / Conteúdo",
    desc: "Artigos sobre mercado imobiliário, dicas de compra e financiamento. Ajuda no SEO e atrai visitantes orgânicos.",
    badge: "SEO",
    badgeColor: "#15803D",
    badgeBg: "#F0FDF4",
  },
  {
    icon: Smartphone,
    title: "App Mobile (PWA)",
    desc: "O site funciona como um app no celular, com ícone na tela inicial, sem precisar publicar na App Store.",
    badge: "Opcional",
    badgeColor: "#888",
    badgeBg: "#F4F4F4",
  },
];

const card = {
  background: "#FFFFFF",
  border: "1px solid #DDE2EA",
  borderRadius: "8px",
  boxShadow: "0 4px 20px rgba(13,43,78,0.06)",
};

export function Slide10Extras({ slideNum, total }: Props) {
  return (
    <SlideLayout
      slideNum={slideNum}
      total={total}
      label="Funcionalidades Extras"
      title="Outras Páginas e Recursos"
      description="Funcionalidades opcionais que podem ser incluídas conforme a necessidade do projeto."
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "10px", height: "100%" }}>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px", flex: 1, minHeight: 0 }}>
          {paginas.map(({ icon: Icon, title, desc, badge, badgeColor, badgeBg }) => (
            <div
              key={title}
              style={{ ...card, padding: "16px 18px", display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "8px" }}>
                <div style={{
                  width: "34px", height: "34px", borderRadius: "7px", flexShrink: 0,
                  background: "#EDF1F7", display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Icon size={16} style={{ color: "#0D2B4E" }} strokeWidth={1.5} />
                </div>
                <span style={{
                  fontSize: "9px", fontWeight: 700, letterSpacing: "0.06em",
                  padding: "3px 8px", borderRadius: "3px",
                  background: badgeBg, color: badgeColor,
                  whiteSpace: "nowrap",
                }}>
                  {badge}
                </span>
              </div>
              <div>
                <p style={{ fontSize: "13px", fontWeight: 700, color: "#111111", marginBottom: "6px", lineHeight: 1.3 }}>{title}</p>
                <p style={{ fontSize: "12px", color: "#666666", lineHeight: 1.6 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px",
        }}>
          <div style={{
            padding: "12px 16px", borderRadius: "7px",
            background: "#EDF1F7", border: "1px solid #D0DCE8",
            display: "flex", alignItems: "center", gap: "10px",
          }}>
            <Zap size={16} strokeWidth={1.5} style={{ color: "#0D2B4E", flexShrink: 0 }} />
            <p style={{ fontSize: "12px", color: "#0D2B4E", lineHeight: 1.5 }}>
              <strong>Cada funcionalidade é orçada separadamente.</strong> O projeto começa com o essencial e cresce conforme a demanda.
            </p>
          </div>
          <div style={{
            padding: "12px 16px", borderRadius: "7px",
            background: "#F9FAFB", border: "1px solid #DDE2EA",
            display: "flex", alignItems: "center", gap: "10px",
          }}>
            <Star size={16} strokeWidth={1.5} style={{ color: "#D97706", flexShrink: 0 }} />
            <p style={{ fontSize: "12px", color: "#555555", lineHeight: 1.5 }}>
              Todas as funcionalidades são <strong style={{ color: "#111" }}>desenvolvidas sob medida</strong> — sem templates prontos ou limitações de plataforma.
            </p>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
