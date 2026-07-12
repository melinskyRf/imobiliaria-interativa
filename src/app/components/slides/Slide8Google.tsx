import { TrendingUp, MousePointerClick, Store, Info } from "lucide-react";
import { SlideLayout } from "../SlideLayout";

interface Props { slideNum: number; total: number }

const estrategias = [
  {
    icon: TrendingUp,
    title: "SEO — Otimização Orgânica",
    price: "R$ 500 – R$ 3.000",
    period: "/mês",
    desc: "Produção de conteúdo, otimização técnica e link building. Resultado sustentável a médio e longo prazo.",
  },
  {
    icon: MousePointerClick,
    title: "Google Ads",
    price: "A partir de R$ 500",
    period: "/mês",
    desc: "Anúncios pagos que aparecem imediatamente no topo. Controle total do orçamento e segmentação por cidade.",
  },
  {
    icon: Store,
    title: "Perfil da Empresa no Google",
    price: "Gratuito",
    period: "",
    desc: "Aparece no Google Maps e no painel lateral das buscas. Essencial para qualquer imobiliária local.",
  },
];

const cardStyle = {
  background: "#FFFFFF",
  border: "1px solid #E5E5E5",
  borderRadius: "6px",
  boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
};

export function Slide8Google({ slideNum, total }: Props) {
  return (
    <SlideLayout
      slideNum={slideNum}
      total={total}
      label="Primeiras Posições"
      title="Para Aparecer nas Primeiras Posições"
      description="Ter o site é o primeiro passo. Chegar ao topo do Google exige estratégia contínua."
    >
      <div className="flex flex-col gap-4 h-full">
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "12px",
            padding: "14px 18px",
            background: "#FAFAFA",
            border: "1px solid #E5E5E5",
            borderLeft: "3px solid #0D2B4E",
            borderRadius: "0 6px 6px 0",
          }}
        >
          <Info size={15} style={{ color: "#0D2B4E", marginTop: "1px", flexShrink: 0 }} strokeWidth={1.5} />
          <p style={{ fontSize: "13px", color: "#444444", lineHeight: 1.65 }}>
            <strong style={{ color: "#111111" }}>Atenção:</strong> ter o site não garante aparecer no topo do Google.
            A otimização técnica cria a base — mas é preciso investir em visibilidade para alcançar as primeiras posições.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 flex-1 min-h-0">
          {estrategias.map(({ icon: Icon, title, price, period, desc }) => (
            <div key={title} style={{ ...cardStyle, padding: "24px" }}>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "6px",
                  background: "#EDF1F7",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "16px",
                }}
              >
                <Icon size={17} style={{ color: "#0D2B4E" }} strokeWidth={1.5} />
              </div>

              <p style={{ fontSize: "14px", fontWeight: 700, color: "#111111", marginBottom: "14px", lineHeight: 1.3 }}>
                {title}
              </p>

              <div
                style={{
                  paddingBottom: "14px",
                  marginBottom: "14px",
                  borderBottom: "1px solid #F0F0F0",
                }}
              >
                <span style={{ fontSize: "18px", fontWeight: 800, color: "#0D2B4E", letterSpacing: "-0.02em" }}>
                  {price}
                </span>
                {period && (
                  <span style={{ fontSize: "12px", color: "#AAAAAA", marginLeft: "2px" }}>{period}</span>
                )}
              </div>

              <p style={{ fontSize: "12px", color: "#888888", lineHeight: 1.65 }}>{desc}</p>
            </div>
          ))}
        </div>

        <div
          style={{
            padding: "12px 16px",
            background: "#EDF1F7",
            borderRadius: "4px",
            textAlign: "center",
          }}
        >
          <p style={{ fontSize: "12px", color: "#0D2B4E", fontWeight: 500 }}>
            Posso orientar e executar qualquer uma dessas estratégias junto com o desenvolvimento do site.
          </p>
        </div>
      </div>
    </SlideLayout>
  );
}
