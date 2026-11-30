# ValeClass — Plataforma de Classificados & Marketplace Nacional (Next.js 16 + TypeScript)

Protótipo funcional desenvolvido em **Next.js 16.4.6 (App Router LTS)**, **React 19**, **TypeScript** e **Tailwind CSS** para demonstrar arquitetura modular, velocidade de carregamento, experiência mobile-first e fluxo completo de monetização para uma plataforma moderna de classificados nacionais.

**Engenharia e Arquitetura:** [Lucas Duran — Luduranoficiall](https://www.luduranoficiall.com)

## Funcionalidades Demonstradas ao Vivo

- **Busca Instantânea & Filtros Combinados:** Pesquisa por palavra-chave, filtro por Estado (UF), categorias (`Compra e Venda`, `Veículos`, `Imóveis`, `Serviços`, `Empregos`), ordenação por preço/destaques e filtro rápido para anúncios com vídeo.
- **Contato Direto via WhatsApp:** Botão de conversão em cada card e no modal de detalhes com mensagem pré-preenchida (título e valor do anúncio).
- **Integração com YouTube ("Não listado"):** Extração automática de ID e player `16:9` incorporado sem sobrecarregar o servidor com arquivos de vídeo brutos.
- **Publicação Completa (`+ Anunciar Grátis`):** Formulário tipado com upload de imagem (pré-visualização imediata), definição de categoria, localização e persistência local para testes em tempo real.
- **Fluxo de Monetização (`Pague sua conta aqui`):** Simulação de checkout em PIX, Cartão de Crédito e Boleto com contagem de redirecionamento automático e ativação imediata do selo **DESTAQUE** no topo da vitrine.
- **Modo Claro e Modo Escuro:** Alternância instantânea de tema preservando legibilidade e contraste.

## Stack Tecnológica

| Camada | Protótipo (Demo) | Arquitetura Recomendada para Produção |
| :--- | :--- | :--- |
| **Frontend** | Next.js 16.4.6 + React 19 + TypeScript + Tailwind CSS | Next.js 16 (App Router / LTS) + TypeScript + Tailwind CSS |
| **Hospedagem / Edge** | Vercel Edge Network (CDN Global) | Vercel CDN ou VPS Linux Dedicada no Brasil (2+ vCPU, 4+ GB RAM, NVMe) |
| **Banco de Dados** | LocalStorage (persistência no navegador) | PostgreSQL com índices otimizados para busca e filtros |
| **Mídia & Vídeos** | Base64 Preview + Embed YouTube | Storage/CDN para imagens otimizadas (WebP) + YouTube Não Listado |
| **Pagamentos** | Simulador de Checkout Automático | API Mercado Pago / Asaas (PIX, Cartão, Boleto + Webhooks automáticos) |

## Como Executar Localmente

```bash
npm install
npm run dev
```

---

Desenvolvido por **Lucas Duran** — [Luduranoficiall](https://www.luduranoficiall.com) | Contato: +55 12 99626-2600
