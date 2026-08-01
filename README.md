# Despensa — loja demo do nicho alimentício

Cópia do starter [`ecomplus/store`](https://github.com/ecomplus/store)
tematizada para **alimentos, bebidas e mercearia**. Serve de vitrine navegável
para a hipótese de nicho que hoje só existe como página de venda no site
institucional.

- Marca e copy: `www.e-com.plus/src/config/brands.ts`, objeto `despensa`
  (rota `/demo/despensa`).
- Argumentos do nicho: `www.e-com.plus/src/pages/segmentos/alimenticio.astro`.
- Vitrine do nicho: `www.e-com.plus/src/components/alimenticio/vitrine/`.
- Referência de mercado: [tiasonia.com.br](https://www.tiasonia.com.br) — case
  publicado da plataforma, granola D2C de indústria.

> **Protótipo interno.** Nome, logo e domínio são placeholders. Nenhum número
> de resultado foi inventado: os únicos dados de performance citados no
> material do nicho são os publicados nas páginas de case do site.

## O que foi customizado em relação ao starter

| Arquivo | O que mudou |
|---|---|
| `functions/ssr/content/settings.json` | Nome, descrição, domínio, logo/ícone, `primaryColor` terracota + `secondaryColor` verde erva, desconto de 5% no Pix, frete grátis a partir de R$ 129 |
| `functions/ssr/tailwind.config.js` | Escala neutra quente (creme/areia) no lugar do cinza padrão, raio de borda mais suave |
| `functions/ssr/content/layout.json` | Pitch bar (frete, Pix, assinatura), títulos das listas do rodapé, `ogImage` |
| `functions/ssr/content/pages/home.json` | Hero de 2 slides, 3 vitrines de produto, grade de 3 banners e a seção de nicho |
| `functions/ssr/src/sections/NichoAlimenticioSection.astro` | **Novo.** Filtros por restrição alimentar, garantias de validade/cadeia fria e chamada de reposição programada |
| `functions/ssr/src/sections/_Sections.astro` | Registro da seção customizada `c:nicho-alimenticio` |
| `functions/ssr/content/extra-pages/` | Contato, trocas e termos reescritos em PT-BR (termos ficaram como pendência explícita, sem texto jurídico inventado) |
| `functions/ssr/public/img/uploads/` | Banners do Unsplash; imagens de demo do starter removidas. Créditos em `CREDITOS.md` |

## Por que a seção de nicho é um componente, e não HTML no CMS

O UnoCSS/Tailwind desta stack varre apenas `./src/**` — classe utilitária
escrita dentro de `content/pages/*.json` (seção `custom-html`) não gera CSS. Por
isso a vitrine do nicho é um `.astro` em `src/sections/`, registrado pela
convenção `c:` que o `_Sections.astro` já previa.

## Rodando

```bash
npm i
npm run dev     # http://localhost:3000
npm run build
```

O catálogo é remoto: sem uma loja E-Com Plus configurada (`npm run setup`), as
vitrines de produto vêm vazias — o hero, os banners e a seção de nicho
renderizam normalmente.

## Pendências conhecidas

- Logo e ícone são wordmarks SVG placeholder, com o texto em `<text>`. Ao
  definir a identidade, vetorizar o texto para não depender da fonte do
  dispositivo.
- As rotas de filtro (`/s/sem-gluten`, `/s/mercearia`, `/assine`…) só respondem
  depois que o catálogo tiver as categorias e especificações correspondentes.
- Conjunto de ícones segue o padrão do starter (heroicons). Trocar por lucide
  ou tabler exige adicionar `@iconify-json/<set>` às dependências — hoje só
  heroicons, fa6-brands e logos vêm com `@cloudcommerce/storefront`.
- A paleta do nicho, diferente da de beleza, não veio de levantamento de temas
  campeões — está marcada como `TODO: validar` em `brands.ts` e aqui.

---

Documentação do starter: [SETUP.pt-BR.md](./SETUP.pt-BR.md) ·
[Cloud Commerce](https://github.com/ecomplus/cloud-commerce)
