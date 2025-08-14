# Next.js + Tailwind + ShadCN UI Template

Este é um **template inicial de projeto** feito com Next.js, Tailwind CSS e ShadCN UI, pronto para servir como base para novos projetos. Ele inclui dark/light mode, fontes personalizadas, header com menu, cards interativos e botões estilizados.

---

## 📦 Tecnologias Utilizadas

- [Next.js](https://nextjs.org/) (App Router + TypeScript)
- [Tailwind CSS](https://tailwindcss.com/)
- [ShadCN UI](https://ui.shadcn.com/)
- [Google Fonts](https://fonts.google.com/) - Geist e Geist Mono
- Imagens locais usando `next/image`

---

## ⚡ Instalação

1. Clone o repositório:

```bash
git clone <seu-repositorio>
cd <nome-do-projeto>
```
2. Instale as dependências:
```bash
npm install
# ou
yarn
````
3. Rode o projeto em modo desenvolvimento:

```bash
npm run dev
# ou
yarn dev
```
Abra http://localhost:3000 para ver o projeto rodando.

## 🏗 Estrutura do Projeto
```bash
next-tailwind-shadcn-template/
├─ public/                  # Pasta de arquivos estáticos
│  ├─ next.svg              # Imagens locais (otimizadas pelo Next.js)
│  └─ favicon.ico
├─ src/                     # Código-fonte do projeto
│  ├─ components/           # Componentes compartilhados
│  │  ├─ ui/                # Componentes do ShadCN (Button, Card, etc.)
│  │  ├─ imageColumn.tsx    # Exemplo de componente customizado
│  │  └─ ...
│  ├─ pages/                # Páginas do Next.js
│  │  ├─ index.tsx          # Página inicial (Hero, Cards, Footer)
│  │  └─ ...
│  ├─ styles/               # Estilos globais
│  │  ├─ globals.css
│  │  └─ ...
├─ tsconfig.json
├─ package.json
└─ README.md
```

## 🎨 Configuração de Fontes
Foram adicionadas fontes do Google Fonts:
```bash
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
```
As fontes são aplicadas globalmente usando className na div principal do Home.

## 🧩 ShadCN UI
Os componentes adicionados:
```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add navigation-menu
```
- Button: usado no Hero e nos Cards.
- Card: usado para exibir cards com título, descrição, imagem e botão.
- NavigationMenu: usado no Header para criar um menu dropdown simples.

## 🖼 Tela de Cards
- Cards são exibidos em grid responsivo: 1 coluna em mobile, 2 em tablets, 3 em desktops.
- Cada Card contém:
  - Imagem (next/image)
  - CardHeader com título
  - CardContent com descrição
  - CardFooter com botão secundário
  - Cards possuem efeito hover (shadow, scale) para destaque.

## 🟢 Header
- NavigationMenu com links Home, Sobre e Contato.
- Responsivo e pronto para dark/light mode.

## 🎛 Footer
- Footer simples com texto neutro.
- Compatível com dark/light mode.

## 🌐 Referências
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs/installation/using-vite)
- [ShadCN UI](https://ui.shadcn.com)
- [Next.js Google Fonts](https://nextjs.org/docs/pages/getting-started/fonts)

### Feito com ❤️ usando Next.js, Tailwind e ShadCN UI.