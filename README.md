<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:1e3a8a,60:2563eb,100:60a5fa&height=150&section=header&text=Amigos%20Peludos%20%F0%9F%90%BE&fontSize=40&fontColor=ffffff&fontAlignY=40&desc=Site%20para%20Ado%C3%A7%C3%A3o%20de%20Animais&descSize=16&descAlignY=64" width="100%" alt="Amigos Peludos Banner" />
</div>

<p align="center">
  <a href="./README.md"><img src="https://img.shields.io/badge/🇧🇷_Português-Ativo-2563eb?style=for-the-badge" alt="Português (Ativo)" /></a>
  <a href="./README.en.md"><img src="https://img.shields.io/badge/🇺🇸_English-Read_in_English-1f2937?style=for-the-badge" alt="Read in English" /></a>
  <a href="https://lucas-baumann.github.io/Site-para-adocao-de-animais/"><img src="https://img.shields.io/badge/🌐_Demo_ao_Vivo-GitHub_Pages-00BC8C?style=for-the-badge" alt="Demo ao Vivo" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-0F172A?style=flat-square&logo=tailwindcss&logoColor=38B2AC" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/React_Router-CA4245?style=flat-square&logo=reactrouter&logoColor=white" alt="React Router" />
  <img src="https://img.shields.io/badge/Lucide_Icons-F56565?style=flat-square&logo=lucide&logoColor=white" alt="Lucide React" />
</p>

---

## 📌 Sobre o Projeto

**Amigos Peludos** é uma aplicação web (SPA) desenvolvida em **React + TypeScript** para um canil de adoção de animais. O projeto oferece uma experiência completa para visitantes conhecerem o trabalho do abrigo, filtrarem pets disponíveis por categoria, realizarem doações via PIX e entrarem em contato com a equipe.

---

## 🖼️ Prévia das Telas

| Home | Galeria de Adoção (com filtros) |
| :---: | :---: |
| ![Home](./docs/screenshots/home.png) | ![Pets](./docs/screenshots/pets.png) |
| **Doações via PIX** | **Contato** |
| ![Doações](./docs/screenshots/donate.png) | ![Contato](./docs/screenshots/contact.png) |

---

## ✨ Funcionalidades & Páginas

| Rota | Página | Descrição |
| :--- | :--- | :--- |
| `/` | **Home** | Hero banner com chamada para adoção (`Adote Agora`) e seção *Por que adotar?* destacando 3 pilares (Amor Incondicional, Faça a Diferença e Complete sua Família). |
| `/pets` | **Pets para Adoção** | Galeria responsiva de animais com **filtro interativo por tipo** (`Todos`, `Gatos`, `Cachorros`), foto, idade, descrição e botão `Quero Adotar`. |
| `/donate` | **Doações** | Página dedicada a contribuições via **PIX** (QR Code + chave `contato@amigospeludos.com`) e detalhamento de como as doações são aplicadas (Alimentação, Cuidados Médicos e Infraestrutura). |
| `/contact` | **Contato** | Layout em duas colunas com informações do abrigo (telefone, e-mail, endereço e horários de funcionamento) e formulário de mensagem com validação de campos obrigatórios. |

---

## 🛠️ Tecnologias Utilizadas

- **[React](https://react.dev/)** — construção da interface baseada em componentes reutilizáveis
- **[TypeScript](https://www.typescriptlang.org/)** — tipagem estática e maior segurança no desenvolvimento
- **[Vite](https://vitejs.dev/)** — servidor de desenvolvimento rápido e build otimizado
- **[React Router DOM](https://reactrouter.com/)** — navegação SPA entre páginas (`BrowserRouter`, `Routes`, `Route`)
- **[Tailwind CSS](https://tailwindcss.com/)** — estilização utilitária e layout responsivo
- **[Lucide React](https://lucide.dev/)** — biblioteca de ícones leves e consistentes

---

## 📂 Estrutura do Projeto

```text
Site-para-adocao-de-animais/
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── src/
    ├── App.tsx                 # Configuração das rotas e layout base
    ├── main.tsx                # Ponto de entrada da aplicação
    ├── index.css               # Estilos globais e diretivas Tailwind
    ├── components/
    │   ├── Navbar.tsx          # Barra de navegação fixa com links das páginas
    │   └── Footer.tsx          # Rodapé institucional
    └── pages/
        ├── Home.tsx            # Página inicial e seção "Por que adotar?"
        ├── Pets.tsx            # Galeria de pets com filtro (Todos / Gatos / Cachorros)
        ├── Donate.tsx          # Página de doações via PIX
        └── Contact.tsx         # Informações do canil e formulário de contato
```

---

## 🚀 Como Rodar Localmente

### Pré-requisitos
- **Node.js** (v18+) e **npm**

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/Lucas-Baumann/Site-para-adocao-de-animais.git
cd Site-para-adocao-de-animais

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

---

## 👨‍💻 Autor

Desenvolvido por **[Lucas Baumann](https://github.com/Lucas-Baumann)** · [LinkedIn](https://www.linkedin.com/in/lucas-baumann1/)
