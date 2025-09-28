====================================================
PROJETO: Modal de Saída em Next.js + TailwindCSS
====================================================

PASTA PRINCIPAL: popup_confirma_sair

OBJETIVO:
Criar uma página principal com um botão "Cerrar sesión".
Ao clicar, aparecerá um modal perguntando:
"¿Estás seguro de
que quieres
cerrar sesión?".
O modal terá quebras de linha, a última linha em negrito, e um ícone de portinha.
Ao confirmar, a página será redirecionada ou executará uma ação de saída.

---

1. PREPARAÇÃO DO AMBIENTE

---

1.1 Instalar Node.js:

- Baixar versão 18 ou superior: https://nodejs.org/
- Durante a instalação, marcar "Add to PATH"
- Verificar instalação: > node -v > npm -v

  1.2 Configurar execução de scripts no PowerShell (Windows): > Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass

---

2. CRIAR PASTA DO PROJETO

---

1. Abrir PowerShell e criar pasta:
   > mkdir C:\Workspace\popup_confirma_sair
   > cd C:\Workspace\popup_confirma_sair

---

3. CRIAR PROJETO NEXT.JS

---

1. Executar comando para criar projeto na pasta atual:

   > npx create-next-app@latest .

2. Responder perguntas:

- TypeScript? -> Sim
- ESLint? -> Sim
- TailwindCSS? -> Sim
- App Router? -> Sim
- Import alias? -> Sim ou Não (depois configuramos)

3. Estrutura inicial criada:

- package.json
- tsconfig.json
- pastas src/app, public, node_modules
- configuração inicial do TailwindCSS

---

4. CONFIGURAR TSConfig PARA ALIAS

---

No tsconfig.json, adicionar alias de import:

{
"compilerOptions": {
"baseUrl": ".",
"paths": {
"@components/_": ["components/_"],
"@styles/_": ["src/app/css/_"]
}
}
}

- "@components/\*" -> para importar componentes sem caminhos relativos longos
- "@styles/\*" -> para importar CSS global

---

5. ESTRUTURA DE PASTAS FINAL

---

popup_confirma_sair/
├─ src/app/
│ ├─ page.tsx -> página principal
│ ├─ layout.tsx
│ └─ css/globals.css -> TailwindCSS global
├─ components/
│ └─ ExitModal.tsx -> modal de confirmação
├─ package.json
├─ tsconfig.json
└─ node_modules/

---

6. CONTEÚDO DOS ARQUIVOS

---

## 6.1 ExitModal.tsx (components/ExitModal.tsx)

"use client";

import { LogOut } from "lucide-react"; // ícone de portinha

interface ExitModalProps {
isOpen: boolean;
onCancel: () => void;
onConfirm: () => void;
}

export default function ExitModal({
isOpen,
onCancel,
onConfirm,
}: ExitModalProps) {
if (!isOpen) return null;

return (

<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
<div className="bg-white p-6 rounded-lg shadow-lg w-80 text-center">
<h2 className="text-lg font-semibold mb-4">
<h2 className="text-lg font-semibold mb-4 text-center flex flex-col items-center">
<LogOut className="w-8 h-8 text-blue-500 mb-2" /> {/_ ícone _/}
¿Estás seguro de
<br />
que quieres
<br />
<strong>salir de la aplicación?</strong>
</h2>
</h2>
<div className="flex justify-around">
<button
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            onClick={onCancel}
          >
Cancelar
</button>
<button
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            onClick={onConfirm}
          >
Cerrar sesión.
</button>
</div>
</div>
</div>
);
}

EXPLICAÇÃO:

- "use client" indica que o componente é renderizado no cliente
- LogOut é o ícone importado da biblioteca lucide-react
- isOpen controla a visibilidade do modal
- onCancel e onConfirm são callbacks para fechar modal ou executar ação
- TailwindCSS centraliza o modal, adiciona sombra, cores e hover
- <br /> quebra linhas e <strong> deixa a última linha em negrito

---

## 6.2 page.tsx (src/app/page.tsx)

"use client";

import { useState } from "react";
import ExitModal from "@components/ExitModal"; // usando alias do tsconfig.json

export default function Home() {
const [isModalOpen, setIsModalOpen] = useState(false);

const handleOpenModal = () => setIsModalOpen(true);
const handleCancel = () => setIsModalOpen(false);
const handleConfirm = () => {
setIsModalOpen(false);
Exemplo: window.location.href = "https://www.google.com";
//Este codigo a baixo é para se tiver que retornar para tela de login num ambiente real
//setIsModalOpen(false);
// limpar sessão/localStorage
//localStorage.removeItem("token");
// redirecionar para login
//window.location.href = "/login";
};

return (

<div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
<h1 className="text-3xl font-bold mb-4">Página de inicio.</h1>
<p className="text-gray-700 mb-8">
Haga clic en el botón de abajo para finalizar su sesión.
</p>

      <button
        onClick={handleOpenModal}
        className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
      >
        Cerrar sesión
      </button>

      <ExitModal
        isOpen={isModalOpen}
        onCancel={handleCancel}
        onConfirm={handleConfirm}
      />
    </div>

);
}

---

## 6.3 layout.tsx (src/app/layout.tsx)

import type { ReactNode } from "react";
import "./css/globals.css"; // caminho correto para o globals.css
import { Geist, Geist_Mono } from "next/font/google";

// Configuração das fontes do Google
const geistSans = Geist({
variable: "--font-geist-sans",
subsets: ["latin"],
});

const geistMono = Geist_Mono({
variable: "--font-geist-mono",
subsets: ["latin"],
});

interface RootLayoutProps {
children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
return (

<html
lang="pt-BR"
className={`${geistSans.variable} ${geistMono.variable}`} >
<body className="bg-gray-100 font-sans">{children}</body>
</html>
);
}

---

## 6.4 globals.css (src/app/css/globals.css)

@import "tailwindcss";

:root {
--background: #ffffff;
--foreground: #171717;
}

@theme inline {
--color-background: var(--background);
--color-foreground: var(--foreground);
--font-sans: var(--font-geist-sans);
--font-mono: var(--font-geist-mono);
}

@media (prefers-color-scheme: dark) {
:root {
--background: #0a0a0a;
--foreground: #ededed;
}
}

body {
background: var(--background);
color: var(--foreground);
font-family: Arial, Helvetica, sans-serif;
}

---

## 6.5 tsconfig.json

{
"compilerOptions": {
"target": "esnext",
"lib": [
"dom",
"dom.iterable",
"esnext"
],
"allowJs": true,
"skipLibCheck": true,
"strict": true,
"forceConsistentCasingInFileNames": true,
"noEmit": true,
"incremental": true,
"esModuleInterop": true,
"module": "esnext",
"moduleResolution": "node",
"resolveJsonModule": true,
"isolatedModules": true,
"jsx": "preserve",
"baseUrl": ".", // raiz do projeto
"paths": {
"@components/_": [
"components/_"
], // alias para componentes
"@styles/_": [
"src/app/css/_"
] // alias para CSS / styles
},
"plugins": [
{
"name": "next"
}
]
},
"include": [
"**/*.ts",
"**/*.tsx",
"next-env.d.ts",
".next/types/**/*.ts"
],
"exclude": [
"node_modules"
]
}

---

7. INSTALAR ÍCONES

---

1. No terminal, instalar Lucide React:

   > npm install lucide-react

2. Permite usar ícones como LogOut dentro do modal

---

8. EXECUTAR O PROJETO

---

1. Instalar dependências:

   > npm install

2. Rodar servidor de desenvolvimento:

   > npm run dev

3. Abrir navegador:
   http://localhost:3000

4. Testar:

- Clicar botão "Cerrar sesión" → modal aparece
- Clicar "Cancelar" → modal fecha
- Clicar "Cerrar sesión" no modal → página redireciona

---

9. CONCLUSÃO

---

- Projeto funcional em Next.js 13+ com TypeScript
- TailwindCSS para estilização rápida e responsiva
- Modal com texto em espanhol, linhas separadas e negrito na última linha
- Ícone de portinha adicionado via Lucide React
- Saída simulada via redirecionamento ou logout

====================================================
FIM DO DOCUMENTO
====================================================
