import { Code2, Server, Globe, Wrench, CheckCircle } from "lucide-react";
import { SlideLayout } from "../SlideLayout";

interface Props { slideNum: number; total: number }

const itens = [
  {
    icon: Code2,
    title: "Desenvolvimento",
    tipo: "Pagamento único",
    min: "R$ 5.000",
    max: "R$ 15.000",
    suffix: "",
    highlight: true,
    features: [
      "Busca com filtros avançados",
      "Integração com WhatsApp",
      "Painel administrativo",
      "Área dos corretores",
      "SEO técnico configurado",
    ],
  },
  {
    icon: Server,
    title: "Hospedagem",
    tipo: "Mensalidade",
    min: "R$ 40",
    max: "R$ 150",
    suffix: "/mês",
    highlight: false,
    features: [
      "Servidor dedicado",
      "SSL gratuito",
      "Backups automáticos",
      "Suporte técnico",
    ],
  },
  {
    icon: Globe,
    title: "Domínio",
    tipo: "Renovação anual",
    min: "R$ 40",
    max: "R$ 80",
    suffix: "/ano",
    highlight: false,
    features: [
      "Endereço .com.br",
      "Opção .com ou .imb.br",
      "Renovado 1× por ano",
    ],
  },
  {
    icon: Wrench,
    title: "Manutenção",
    tipo: "Mensal opcional",
    min: "R$ 200",
    max: "R$ 800",
    suffix: "/mês",
    highlight: false,
    features: [
      "Atualizações de conteúdo",
      "Correções e melhorias",
      "Relatório mensal",
      "Suporte prioritário",
    ],
  },
];

export function Slide7Investimento({ slideNum, total }: Props) {
  return (
    <SlideLayout
      slideNum={slideNum}
      total={total}
      label="Investimento"
      title="Valores Transparentes"
      description="Sem surpresas ou cobranças ocultas. Tudo detalhado antes de começar o projeto."
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", height: "100%" }}>
        {itens.map(({ icon: Icon, title, tipo, min, max, suffix, highlight, features }) => (
          <div
            key={title}
            style={{
              background: highlight ? "#0D2B4E" : "#FFFFFF",
              border: highlight ? "1px solid #0D2B4E" : "1px solid #DDE2EA",
              borderRadius: "8px",
              padding: "20px 18px",
              boxShadow: highlight
                ? "0 8px 32px rgba(13,43,78,0.22)"
                : "0 4px 20px rgba(13,43,78,0.06)",
              display: "flex",
              flexDirection: "column",
              gap: "0",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {highlight && (
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: "3px",
                background: "linear-gradient(to right, #4A8FC0, #7BB5D8)",
              }} />
            )}

            <div style={{
              width: "32px", height: "32px", borderRadius: "6px", marginBottom: "14px",
              background: highlight ? "rgba(255,255,255,0.1)" : "#EDF1F7",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Icon size={16} style={{ color: highlight ? "#FFFFFF" : "#0D2B4E" }} strokeWidth={1.5} />
            </div>

            <p style={{
              fontSize: "13px", fontWeight: 700, marginBottom: "3px",
              color: highlight ? "#FFFFFF" : "#111111",
            }}>
              {title}
            </p>

            <span style={{
              fontSize: "10px", fontWeight: 500, marginBottom: "14px",
              color: highlight ? "rgba(255,255,255,0.5)" : "#AAAAAA",
              display: "block",
            }}>
              {tipo}
            </span>

            <div style={{ marginBottom: "16px" }}>
              <p style={{ fontSize: "9px", color: highlight ? "rgba(255,255,255,0.35)" : "#CCCCCC", marginBottom: "5px", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                Faixa de valores
              </p>
              <div style={{ display: "flex", alignItems: "baseline", gap: "4px", flexWrap: "wrap" }}>
                <span style={{
                  fontSize: "20px", fontWeight: 800, letterSpacing: "-0.02em",
                  color: highlight ? "#FFFFFF" : "#0D2B4E",
                }}>
                  {min}
                </span>
                <span style={{ fontSize: "12px", color: highlight ? "rgba(255,255,255,0.3)" : "#CCCCCC" }}>–</span>
                <span style={{
                  fontSize: "15px", fontWeight: 700,
                  color: highlight ? "rgba(255,255,255,0.8)" : "#0D2B4E",
                }}>
                  {max}
                </span>
                {suffix && (
                  <span style={{ fontSize: "10px", color: highlight ? "rgba(255,255,255,0.4)" : "#AAAAAA" }}>
                    {suffix}
                  </span>
                )}
              </div>
            </div>

            <div style={{ borderTop: `1px solid ${highlight ? "rgba(255,255,255,0.08)" : "#F0F0F0"}`, paddingTop: "12px", marginTop: "auto" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                {features.map((f) => (
                  <div key={f} style={{ display: "flex", alignItems: "flex-start", gap: "7px" }}>
                    <CheckCircle
                      size={11}
                      strokeWidth={2}
                      style={{ color: highlight ? "#4A8FC0" : "#0D2B4E", flexShrink: 0, marginTop: "1px", opacity: highlight ? 1 : 0.6 }}
                    />
                    <span style={{ fontSize: "11px", lineHeight: 1.4, color: highlight ? "rgba(255,255,255,0.65)" : "#666666" }}>
                      {f}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
}
