# Plano: Slides do Site Imobiliária

## Context

O usuário quer criar uma apresentação visual em formato de slides (tipo pitch deck interativo) de um site para imobiliária. São 8 slides cobrindo funcionalidades, preços e estratégias de marketing. O resultado deve ser uma aplicação React com navegação entre slides, visualmente atraente e profissional.

---

## Approach

### Design
- Paleta: fundo escuro navy/azul profundo + acento dourado/âmbar → transmite confiança e sofisticação imobiliária
- Tipografia: importar `Inter` do Google Fonts (sans-serif moderno) via `src/styles/fonts.css`
- Layout: cada slide ocupa 100vw × 100vh, navegação por setas + dots + teclado (←/→)
- Animações: usar `motion` (motion/react) para transições suaves entre slides
- Ícones: `lucide-react`
- Imagens de propriedades: `mcp__plugin_make_unsplash__search_photos` para buscar fotos reais

### Componentes a criar

| Arquivo | Responsabilidade |
|---|---|
| `src/app/App.tsx` | Container principal do slideshow, estado do slide atual, handlers de teclado |
| `src/app/components/SlideNav.tsx` | Dots de navegação + botões ← → |
| `src/app/components/slides/Slide1Hero.tsx` | Capa com branding e tagline |
| `src/app/components/slides/Slide2Busca.tsx` | Mockup de busca de imóveis com filtros e cards |
| `src/app/components/slides/Slide3WhatsApp.tsx` | Demonstração do botão WhatsApp |
| `src/app/components/slides/Slide4Painel.tsx` | Painel administrativo (mockup de dashboard) |
| `src/app/components/slides/Slide5Corretores.tsx` | Área dos corretores com login/cards |
| `src/app/components/slides/Slide6SEO.tsx` | SEO e Google Maps |
| `src/app/components/slides/Slide7Investimento.tsx` | Tabela de preços/investimento |
| `src/app/components/slides/Slide8Google.tsx` | Estratégias para primeiras posições |

### Navegação
- `useState` para `currentSlide` (0–7)
- `useEffect` com `keydown` listener para ← → PageUp/PageDown
- Botões < > laterais + dots clicáveis na parte inferior
- Swipe mobile opcional (pointer events)

### Pacotes utilizados (todos já instalados)
- `motion/react` → animações de entrada/saída dos slides
- `lucide-react` → ícones (Search, MessageCircle, LayoutDashboard, Users, Globe, DollarSign, TrendingUp, ChevronLeft, ChevronRight, Building2, MapPin, Bed, Camera)
- Tailwind v4 → estilização
- Google Fonts Inter → via `src/styles/fonts.css`

---

## Slides — detalhamento

### Slide 1 — Hero
- Fundo gradiente navy escuro
- Logo/ícone de imobiliária (Building2)
- Título grande: "Seu Site Imobiliário Profissional"
- Subtítulo: "Da busca ao fechamento, tudo em um só lugar"
- Crachá/pill: "Site completo · WhatsApp · SEO · Painel Admin"

### Slide 2 — Busca de Imóveis
- Barra de busca com campos: Cidade/Bairro, Valor máx, Quartos
- Grid de 3 cards de imóvel com foto (Unsplash), preço, localização, quartos
- Destaque visual nos filtros

### Slide 3 — WhatsApp
- Mockup de card de imóvel com botão verde "Falar pelo WhatsApp"
- Balão de mensagem pré-pronta: "Olá! Tenho interesse no imóvel [endereço]..."
- Ícone MessageCircle verde

### Slide 4 — Painel Administrativo
- Mockup simplificado de dashboard: stat cards (imóveis, visitas, contatos)
- Lista de imóveis com botões Editar/Excluir
- Destaque "Sem precisar de programação"

### Slide 5 — Área Corretores
- 3 cards de corretor com avatar, nome, quantidade de imóveis, botão "Ver imóveis"
- Ícone cadeado "Login próprio"
- Seta mostrando fluxo: Visitante → Lead → Corretor

### Slide 6 — SEO e Google
- Mockup de resultado de busca do Google (styled)
- Pin do Google Maps
- Checklist: URL amigável, meta tags, Schema.org, sitemap
- Badge "Google Maps" e "Busca local"

### Slide 7 — Investimento
- 3 colunas de preço: Desenvolvimento, Hospedagem, Domínio
- Cada um com faixa de valores e ícone
- Fundo com destaque visual para "pagamento único"

### Slide 8 — Primeiras Posições Google
- Alerta/destaque: "Ter o site não garante o topo"
- 3 cards: SEO (R$ 500–3.000/mês), Google Ads (a partir de R$ 500/mês), Google Business (Gratuito)
- Ícones e cores diferenciadas

---

## Verificação

Após implementar:
1. Navegar pelos 8 slides com teclado (← →)
2. Navegar clicando nos dots e setas
3. Verificar responsividade em tela estreita
4. Confirmar animações de transição funcionando
5. Verificar que textos do brief estão todos representados
