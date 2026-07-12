import { Search, MapPin, Bed, Heart, ChevronDown, SlidersHorizontal } from "lucide-react";
import { SlideLayout } from "../SlideLayout";
import { BrowserMockup, SiteNav } from "../BrowserMockup";

interface Props { slideNum: number; total: number }

const imoveis = [
  { title: "Casa em Alphaville", price: "R$ 1.850.000", location: "Barueri, SP", beds: 4, area: "320 m²", tag: "Destaque", img: "https://images.unsplash.com/photo-1760067537293-6b30141d6a52?w=300&h=160&fit=crop&auto=format" },
  { title: "Apto Vista Panorâmica", price: "R$ 920.000", location: "Florianópolis, SC", beds: 3, area: "118 m²", tag: "Novo", img: "https://images.unsplash.com/photo-1760067537524-a0c0703d9721?w=300&h=160&fit=crop&auto=format" },
  { title: "Cobertura Duplex", price: "R$ 2.100.000", location: "São Paulo, SP", beds: 3, area: "210 m²", tag: "Exclusivo", img: "https://images.unsplash.com/photo-1760067538022-8ef8739b1b18?w=300&h=160&fit=crop&auto=format" },
  { title: "Studio Centro", price: "R$ 1.800/mês", location: "São Paulo, SP", beds: 1, area: "42 m²", tag: "Aluguel", img: "https://images.unsplash.com/photo-1544989163-df6cdad98651?w=300&h=160&fit=crop&auto=format" },
];

export function Slide2Busca({ slideNum, total }: Props) {
  return (
    <SlideLayout slideNum={slideNum} total={total} label="Busca de Imóveis" title="Página de Busca" description="O visitante filtra por cidade, bairro, valor e quartos. Fotos e vídeos em cada anúncio.">
      <BrowserMockup url="www.suaimobiliaria.com.br/imoveis">
        <SiteNav active="Comprar" />

        {/* Filter bar */}
        <div style={{ padding: "10px 14px", background: "#F4F6FA", borderBottom: "1px solid #EAECF0", display: "flex", gap: "6px", alignItems: "center", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "4px", background: "#fff", border: "1px solid #DDE2EA", borderRadius: "4px", padding: "5px 10px", flex: 1 }}>
            <MapPin size={10} strokeWidth={1.5} style={{ color: "#AAA" }} />
            <span style={{ fontSize: "10px", color: "#BBB" }}>Cidade ou bairro</span>
          </div>
          {[["Tipo", ChevronDown], ["Valor", ChevronDown], ["Quartos", Bed]].map(([label, Icon]: any) => (
            <div key={label as string} style={{ display: "flex", alignItems: "center", gap: "4px", background: "#fff", border: "1px solid #DDE2EA", borderRadius: "4px", padding: "5px 10px" }}>
              <span style={{ fontSize: "10px", color: "#555" }}>{label as string}</span>
              <Icon size={10} strokeWidth={1.5} style={{ color: "#AAA" }} />
            </div>
          ))}
          <button style={{ display: "flex", alignItems: "center", gap: "4px", background: "#fff", border: "1px solid #DDE2EA", borderRadius: "4px", padding: "5px 10px", cursor: "pointer" }}>
            <SlidersHorizontal size={10} strokeWidth={1.5} style={{ color: "#555" }} />
            <span style={{ fontSize: "10px", color: "#555" }}>Filtros</span>
          </button>
          <button style={{ display: "flex", alignItems: "center", gap: "4px", background: "#0D2B4E", border: "none", borderRadius: "4px", padding: "5px 12px", cursor: "pointer" }}>
            <Search size={10} strokeWidth={2} style={{ color: "#fff" }} />
            <span style={{ fontSize: "10px", color: "#fff", fontWeight: 700 }}>Buscar</span>
          </button>
        </div>

        {/* Results header */}
        <div style={{ padding: "8px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #F0F0F0", flexShrink: 0 }}>
          <span style={{ fontSize: "10px", color: "#555" }}><strong style={{ color: "#111" }}>48 imóveis</strong> encontrados</span>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ fontSize: "9px", color: "#AAA" }}>Ordenar por:</span>
            <span style={{ fontSize: "9px", color: "#0D2B4E", fontWeight: 600 }}>Relevância ↓</span>
          </div>
        </div>

        {/* Grid */}
        <div style={{ flex: 1, padding: "10px 14px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px", overflow: "hidden" }}>
          {imoveis.map((im) => (
            <div key={im.title} style={{ background: "#fff", border: "1px solid #EEEEEE", borderRadius: "5px", overflow: "hidden", boxShadow: "0 1px 6px rgba(0,0,0,0.06)" }}>
              <div style={{ position: "relative", height: "70px" }}>
                <img src={im.img} alt={im.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <span style={{ position: "absolute", top: "5px", left: "5px", background: "#0D2B4E", color: "#fff", fontSize: "7px", fontWeight: 700, padding: "2px 5px", borderRadius: "2px" }}>{im.tag}</span>
                <button style={{ position: "absolute", top: "5px", right: "5px", background: "rgba(255,255,255,0.9)", border: "none", borderRadius: "50%", width: "16px", height: "16px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                  <Heart size={8} strokeWidth={1.5} style={{ color: "#888" }} />
                </button>
              </div>
              <div style={{ padding: "6px 8px" }}>
                <p style={{ fontSize: "9px", fontWeight: 700, color: "#111", marginBottom: "3px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{im.title}</p>
                <div style={{ display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
                  <MapPin size={7} strokeWidth={1.5} style={{ color: "#CCC" }} />
                  <span style={{ fontSize: "8px", color: "#888" }}>{im.location}</span>
                  <Bed size={7} strokeWidth={1.5} style={{ color: "#CCC" }} />
                  <span style={{ fontSize: "8px", color: "#888" }}>{im.beds}q</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "10px", fontWeight: 800, color: "#0D2B4E" }}>{im.price}</span>
                  <span style={{ fontSize: "8px", color: "#BBB" }}>{im.area}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </BrowserMockup>
    </SlideLayout>
  );
}
