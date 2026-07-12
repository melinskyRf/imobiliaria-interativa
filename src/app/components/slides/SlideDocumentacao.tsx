import { CheckCircle, Palette, Settings, Code2, ArrowRight, MessageCircle, Lightbulb, FolderOpen } from "lucide-react";

interface Props { slideNum: number; total: number }

const funcionalidades = [
  { label: "Página inicial com busca", desc: "Filtros por cidade, bairro, valor e quartos. Resultado atualizado em tempo real." },
  { label: "Página de detalhe do imóvel", desc: "Fotos, vídeos, mapa, descrição completa e botão WhatsApp integrado." },
  { label: "Integração com WhatsApp", desc: "Mensagem pré-pronta enviada direto ao corretor responsável pelo imóvel." },
  { label: "Painel administrativo", desc: "Cadastro, edição e exclusão de imóveis. Dashboard com visitas e contatos. Sem programação." },
  { label: "Área dos corretores", desc: "Login individual. Cada corretor gerencia seus próprios imóveis e recebe seus leads." },
  { label: "Área do cliente", desc: "Conta própria para salvar favoritos, ver histórico e configurar alertas de novos imóveis." },
  { label: "SEO técnico configurado", desc: "URLs amigáveis, meta tags, Schema.org para imóveis, sitemap e Google Search Console." },
  { label: "Responsivo e rápido", desc: "Funciona em celular, tablet e desktop. Otimizado para carregamento rápido." },
];

const personalizavel = [
  "Nome, logo e cores da imobiliária",
  "Tipos de imóvel (residencial, comercial, rural…)",
  "Campos de cadastro do imóvel",
  "Filtros e critérios de busca",
  "Formulários de contato e captação de leads",
  "Integração com portais (Zap, VivaReal, OLX…)",
  "Layout e estrutura das páginas",
  "E-mails automáticos e notificações",
];

const opcionais = [
  "Simulador de financiamento",
  "Mapa interativo com pins",
  "Comparação de imóveis",
  "Blog / conteúdo para SEO",
  "App mobile (PWA)",
  "Integração com Google Ads",
];

const tecnologias = [
  { label: "Frontend", desc: "React + Tailwind CSS — interface rápida e responsiva" },
  { label: "Backend", desc: "Node.js + banco de dados — gerenciamento seguro dos dados" },
  { label: "Hospedagem", desc: "Servidor dedicado com SSL, backups e uptime 99,9%" },
  { label: "SEO", desc: "Next.js com SSR — páginas indexáveis pelo Google" },
];

const card = {
  background: "#FFFFFF",
  border: "1px solid #DDE2EA",
  borderRadius: "8px",
  boxShadow: "0 4px 20px rgba(13,43,78,0.06)",
};

export function SlideDocumentacao({ slideNum, total }: Props) {
  return (
    <div className="size-full flex" style={{ background: "#EDF0F5" }}>
      {/* Left navy panel */}
      <div style={{
        width: "252px", flexShrink: 0, background: "#0D2B4E",
        padding: "44px 32px", display: "flex", flexDirection: "column", justifyContent: "space-between",
      }}>
        <div>
          <span style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.2em", color: "#5A8AB0", textTransform: "uppercase", marginBottom: "28px", display: "block" }}>
            Documentação
          </span>
          <h1 style={{ fontSize: "clamp(20px, 2.2vw, 26px)", fontWeight: 800, color: "#FFFFFF", letterSpacing: "-0.025em", lineHeight: 1.2, marginBottom: "20px" }}>
            Tudo que foi apresentado
          </h1>
          <p style={{ fontSize: "13px", color: "#7A9BB5", lineHeight: 1.65, marginBottom: "28px" }}>
            Resumo completo do projeto, funcionalidades, o que pode ser personalizado e próximos passos.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ padding: "10px 14px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "6px" }}>
              <p style={{ fontSize: "10px", color: "#7A9BB5", lineHeight: 1.6 }}>
                Este material é <span style={{ color: "#A8C4D8", fontWeight: 600 }}>meramente ilustrativo</span>. Todos os elementos — cores, textos, funcionalidades e layout — podem ser <span style={{ color: "#A8C4D8", fontWeight: 600 }}>completamente personalizados</span> conforme a identidade e necessidade da sua imobiliária.
              </p>
            </div>

            <div style={{ padding: "10px 14px", background: "rgba(74,143,192,0.1)", border: "1px solid rgba(74,143,192,0.2)", borderRadius: "6px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
                <MessageCircle size={12} strokeWidth={1.5} style={{ color: "#4A8FC0" }} />
                <span style={{ fontSize: "10px", fontWeight: 700, color: "#4A8FC0" }}>Vamos conversar?</span>
              </div>
              <p style={{ fontSize: "10px", color: "#7A9BB5", lineHeight: 1.5 }}>
                Qualquer dúvida sobre funcionalidades, valores ou personalização — é só falar.
              </p>
            </div>
          </div>
        </div>

        <span style={{ fontSize: "11px", color: "#2A5070", letterSpacing: "0.1em", fontWeight: 600 }}>
          {String(slideNum).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>

      {/* Right content */}
      <div style={{ flex: 1, padding: "24px 28px 56px", overflow: "hidden", display: "flex", flexDirection: "column", gap: "10px" }}>

        {/* How we work */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          <div style={{ ...card, padding: "14px 18px", display: "flex", alignItems: "flex-start", gap: "12px", borderLeft: "3px solid #0D2B4E" }}>
            <div style={{ width: "32px", height: "32px", borderRadius: "7px", background: "#EDF1F7", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Lightbulb size={16} strokeWidth={1.5} style={{ color: "#0D2B4E" }} />
            </div>
            <div>
              <p style={{ fontSize: "11px", fontWeight: 800, color: "#111", marginBottom: "4px" }}>A partir das suas ideias</p>
              <p style={{ fontSize: "10px", color: "#666", lineHeight: 1.6 }}>
                Você traz a ideia, a referência ou só descreve o que precisa — desenvolvemos tudo do zero, do jeito que você quer. Paleta de cores, nome, funcionalidades, fluxo de navegação: <strong style={{ color: "#111" }}>100% sob medida</strong>.
              </p>
            </div>
          </div>
          <div style={{ ...card, padding: "14px 18px", display: "flex", alignItems: "flex-start", gap: "12px", borderLeft: "3px solid #4A8FC0" }}>
            <div style={{ width: "32px", height: "32px", borderRadius: "7px", background: "#EDF1F7", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <FolderOpen size={16} strokeWidth={1.5} style={{ color: "#0D2B4E" }} />
            </div>
            <div>
              <p style={{ fontSize: "11px", fontWeight: 800, color: "#111", marginBottom: "4px" }}>A partir dos nossos projetos</p>
              <p style={{ fontSize: "10px", color: "#666", lineHeight: 1.6 }}>
                Temos projetos reais de imobiliárias já desenvolvidos como base. Podemos adaptar um modelo existente para a sua marca — <strong style={{ color: "#111" }}>mais rápido e com custo menor</strong>, mantendo toda a flexibilidade de personalização.
              </p>
            </div>
          </div>
        </div>

        {/* Row 1: features + personalizable */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", flex: 1, minHeight: 0 }}>

          {/* Funcionalidades */}
          <div style={{ ...card, padding: "16px 18px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "12px" }}>
              <div style={{ width: "22px", height: "22px", borderRadius: "5px", background: "#EDF1F7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <CheckCircle size={12} strokeWidth={2} style={{ color: "#0D2B4E" }} />
              </div>
              <p style={{ fontSize: "11px", fontWeight: 700, color: "#111" }}>Funcionalidades Incluídas</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0", flex: 1, overflow: "hidden" }}>
              {funcionalidades.map((f, i) => (
                <div key={f.label} style={{ display: "flex", alignItems: "flex-start", gap: "8px", padding: "6px 0", borderBottom: i < funcionalidades.length - 1 ? "1px solid #F5F5F7" : "none" }}>
                  <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#0D2B4E", flexShrink: 0, marginTop: "5px" }} />
                  <div>
                    <p style={{ fontSize: "10px", fontWeight: 600, color: "#111", lineHeight: 1.3 }}>{f.label}</p>
                    <p style={{ fontSize: "9px", color: "#888", lineHeight: 1.4 }}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: personalizable + optional + tech */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>

            {/* O que pode ser personalizado */}
            <div style={{ ...card, padding: "14px 16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "10px" }}>
                <div style={{ width: "22px", height: "22px", borderRadius: "5px", background: "#EDF1F7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Palette size={12} strokeWidth={1.5} style={{ color: "#0D2B4E" }} />
                </div>
                <p style={{ fontSize: "11px", fontWeight: 700, color: "#111" }}>O que pode ser personalizado</p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px" }}>
                {personalizavel.map((item) => (
                  <div key={item} style={{ display: "flex", alignItems: "flex-start", gap: "5px" }}>
                    <ArrowRight size={9} strokeWidth={2} style={{ color: "#4A8FC0", flexShrink: 0, marginTop: "3px" }} />
                    <span style={{ fontSize: "9px", color: "#444", lineHeight: 1.4 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recursos opcionais */}
            <div style={{ ...card, padding: "14px 16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "10px" }}>
                <div style={{ width: "22px", height: "22px", borderRadius: "5px", background: "#EDF1F7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Settings size={12} strokeWidth={1.5} style={{ color: "#0D2B4E" }} />
                </div>
                <p style={{ fontSize: "11px", fontWeight: 700, color: "#111" }}>Recursos Opcionais</p>
                <span style={{ marginLeft: "auto", fontSize: "9px", color: "#888", fontStyle: "italic" }}>orçado à parte</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px" }}>
                {opcionais.map((item) => (
                  <div key={item} style={{ display: "flex", alignItems: "flex-start", gap: "5px" }}>
                    <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#C8D8EA", flexShrink: 0, marginTop: "4px" }} />
                    <span style={{ fontSize: "9px", color: "#666", lineHeight: 1.4 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tecnologias */}
            <div style={{ ...card, padding: "14px 16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "10px" }}>
                <div style={{ width: "22px", height: "22px", borderRadius: "5px", background: "#EDF1F7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Code2 size={12} strokeWidth={1.5} style={{ color: "#0D2B4E" }} />
                </div>
                <p style={{ fontSize: "11px", fontWeight: 700, color: "#111" }}>Tecnologias Utilizadas</p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5px" }}>
                {tecnologias.map(({ label, desc }) => (
                  <div key={label} style={{ padding: "6px 8px", background: "#F4F6FA", borderRadius: "4px", border: "1px solid #E8ECF2" }}>
                    <p style={{ fontSize: "9px", fontWeight: 700, color: "#0D2B4E", marginBottom: "1px" }}>{label}</p>
                    <p style={{ fontSize: "8px", color: "#888", lineHeight: 1.4 }}>{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
