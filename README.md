# Imobiliária interativa

Apresentação de 12 slides sobre a experiência digital de uma imobiliária.

## Como explorar

Avance da busca de imóveis até o contato por WhatsApp. Os slides seguintes apresentam área do cliente, corretores, SEO e investimento.

## Desenvolvimento local

O projeto usa React, TypeScript e Vite. Use Node.js 22.13+ e npm. Na raiz do repositório, execute

```sh
npm ci --legacy-peer-deps
```

Inicie com `npm run dev` e abra o endereço indicado pelo terminal.

## Onde alterar

- [Estrutura da aplicação](src/app/App.tsx)
- [`src/app/App.tsx`](src/app/App.tsx)
- [Dependências e comandos](package.json)

A ordem está no array slides. Edite cada etapa em src/app/components/slides e teste a navegação pelo teclado. A proposta apresenta telas ilustrativas.

## Validação e publicação

Gere a versão de produção com `npm run build`. Publique o conteúdo de `dist/`. Configure o servidor para devolver `index.html` ao abrir uma rota do aplicativo diretamente.
