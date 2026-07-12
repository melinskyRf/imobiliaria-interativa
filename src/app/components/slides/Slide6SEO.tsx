import { MapPin, Check, ExternalLink } from "lucide-react";
import { SlideLayout } from "../SlideLayout";

interface Props { slideNum: number; total: number }

const checklist = [
  "URLs amigáveis para cada imóvel",
  "Meta tags e Open Graph configurados",
  "Schema.org para imóveis (Rich Snippets)",
  "Sitemap automático gerado e enviado",
  "Imagens otimizadas para carregamento rápido",
  "Integração com Google Search Console",
];

const cardStyle = {
  background: "#FFFFFF",
  border: "1px solid #E5E5E5",
  borderRadius: "6px",
  boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
};

export function Slide6SEO({ slideNum, total }: Props) {
  return (
    <SlideLayout
      slideNum={slideNum}
      total={total}
      label="SEO e Google"
      title="Apareça Onde os Clientes Buscam"
      description="Site otimizado para buscas orgânicas, Google Maps e resultados locais."
    >
      <div className="flex gap-5 h-full">
        <div className="flex flex-col gap-4" style={{ flex: 1 }}>
          <div style={{ ...cardStyle, padding: "20px" }}>
            <p
              style={{
                fontSize: "10px",
                fontWeight: 600,
                letterSpacing: "0.12em",
                color: "#AAAAAA",
                marginBottom: "12px",
                textTransform: "uppercase",
              }}
            >
              Resultado orgânico no Google
            </p>
            <div style={{ padding: "14px", background: "#FAFAFA", borderRadius: "4px", border: "1px solid #F0F0F0" }}>
              <div className="flex items-center gap-2 mb-2">
                <div
                  style={{
                    width: "18px",
                    height: "18px",
                    background: "#4285F4",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span style={{ color: "#fff", fontSize: "9px", fontWeight: 700 }}>G</span>
                </div>
                <span style={{ fontSize: "11px", color: "#555" }}>seusite.com.br › imóveis › alphaville</span>
                <ExternalLink size={10} style={{ color: "#AAAAAA" }} />
              </div>
              <p
                style={{
                  fontSize: "15px",
                  color: "#1A0DAB",
                  fontWeight: 500,
                  lineHeight: 1.3,
                  marginBottom: "4px",
                }}
              >
                Casa 4 quartos em Alphaville, Barueri SP
              </p>
              <p style={{ fontSize: "12px", color: "#545454", lineHeight: 1.55 }}>
                Linda casa com 320m², 4 suítes, piscina e jardim. Localizada no Alphaville 5.{" "}
                <strong style={{ color: "#0D2B4E" }}>R$ 1.850.000.</strong> Consulte mais imóveis similares.
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span style={{ fontSize: "11px", color: "#E37400" }}>★★★★★</span>
                <span style={{ fontSize: "11px", color: "#545454" }}>4.9 · 32 avaliações</span>
              </div>
            </div>
          </div>

          <div style={{ ...cardStyle, padding: "16px 20px" }}>
            <div className="flex items-start gap-3">
              <MapPin size={16} style={{ color: "#EA4335", marginTop: "2px" }} strokeWidth={1.5} />
              <div>
                <p style={{ fontSize: "13px", fontWeight: 600, color: "#111111", marginBottom: "3px" }}>
                  Google Maps e Buscas Locais
                </p>
                <p style={{ fontSize: "12px", color: "#666666", lineHeight: 1.55 }}>
                  Aparece quando buscam "imobiliária em [cidade]" diretamente no Maps. Perfil do Google Meu Negócio integrado.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div style={{ ...cardStyle, flex: 1, padding: "20px" }}>
          <p
            style={{
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.12em",
              color: "#AAAAAA",
              marginBottom: "16px",
              textTransform: "uppercase",
            }}
          >
            Incluso no projeto
          </p>
          <div className="flex flex-col gap-3">
            {checklist.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <div
                  style={{
                    width: "18px",
                    height: "18px",
                    borderRadius: "50%",
                    background: "#EDF1F7",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    marginTop: "1px",
                  }}
                >
                  <Check size={10} style={{ color: "#0D2B4E" }} strokeWidth={2.5} />
                </div>
                <span style={{ fontSize: "13px", color: "#444444", lineHeight: 1.5 }}>{item}</span>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: "20px",
              padding: "12px 14px",
              background: "#EDF1F7",
              borderRadius: "4px",
            }}
          >
            <p style={{ fontSize: "12px", color: "#0D2B4E", lineHeight: 1.55 }}>
              Base técnica sólida para crescer no Google de forma orgânica e sustentável.
            </p>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
