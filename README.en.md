<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:1e3a8a,60:2563eb,100:60a5fa&height=150&section=header&text=Amigos%20Peludos%20%F0%9F%90%BE&fontSize=40&fontColor=ffffff&fontAlignY=40&desc=Pet%20Adoption%20Web%20Application&descSize=16&descAlignY=64" width="100%" alt="Amigos Peludos Banner" />
</div>

<p align="center">
  <a href="./README.md"><img src="https://img.shields.io/badge/🇧🇷_Português-Ler_em_Português-1f2937?style=for-the-badge" alt="Ler em Português" /></a>
  <a href="./README.en.md"><img src="https://img.shields.io/badge/🇺🇸_English-Active-2563eb?style=for-the-badge" alt="English (Active)" /></a>
  <a href="https://lucas-baumann.github.io/Site-para-adocao-de-animais/"><img src="https://img.shields.io/badge/🌐_Live_Demo-GitHub_Pages-00BC8C?style=for-the-badge" alt="Live Demo" /></a>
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

## 📌 About the Project

**Amigos Peludos** is a Single Page Application (SPA) built with **React + TypeScript** for an animal adoption shelter. It provides a clean, responsive flow for visitors to learn about the shelter's mission, filter available pets by category, donate via PIX, and reach out through a contact form.

---

## 🖼️ Screenshots

| Home | Pet Adoption Gallery (with filters) |
| :---: | :---: |
| ![Home](./docs/screenshots/home.png) | ![Pets](./docs/screenshots/pets.png) |
| **PIX Donations** | **Contact** |
| ![Donations](./docs/screenshots/donate.png) | ![Contact](./docs/screenshots/contact.png) |

---

## ✨ Features & Pages

| Route | Page | Description |
| :--- | :--- | :--- |
| `/` | **Home** | Full-width hero banner with an adoption CTA (`Adote Agora`) and a 3-pillar *Why Adopt?* section (*Unconditional Love*, *Make a Difference*, *Complete Your Family*). |
| `/pets` | **Pets Gallery** | Responsive pet grid with **interactive category filters** (`All`, `Cats`, `Dogs`), pet photo, age, description, and an adoption action button. |
| `/donate` | **Donations** | PIX donation page featuring a QR Code, PIX key (`contato@amigospeludos.com`), and a breakdown of how contributions help (*Food*, *Medical Care*, *Infrastructure*). |
| `/contact` | **Contact** | Two-column layout with shelter details (phone, email, address, opening hours) and a contact form with required-field validation. |

---

## 🛠️ Tech Stack

- **[React](https://react.dev/)** — reusable component-based UI
- **[TypeScript](https://www.typescriptlang.org/)** — static typing and developer ergonomics
- **[Vite](https://vitejs.dev/)** — fast dev server and production bundler
- **[React Router DOM](https://reactrouter.com/)** — client-side SPA routing (`BrowserRouter`, `Routes`, `Route`)
- **[Tailwind CSS](https://tailwindcss.com/)** — utility-first responsive styling
- **[Lucide React](https://lucide.dev/)** — crisp, lightweight icon set

---

## 📂 Project Structure

```text
Site-para-adocao-de-animais/
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── src/
    ├── App.tsx                 # Route definitions and base layout
    ├── main.tsx                # Application entry point
    ├── index.css               # Global styles and Tailwind directives
    ├── components/
    │   ├── Navbar.tsx          # Top navigation bar
    │   └── Footer.tsx          # Shelter footer
    └── pages/
        ├── Home.tsx            # Landing page and "Why Adopt?" section
        ├── Pets.tsx            # Pet gallery with category filter (All / Cats / Dogs)
        ├── Donate.tsx          # PIX donation page
        └── Contact.tsx         # Shelter info and contact form
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18+) and **npm**

### Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/Lucas-Baumann/Site-para-adocao-de-animais.git
cd Site-para-adocao-de-animais

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

---

## 👨‍💻 Author

Built by **[Lucas Baumann](https://github.com/Lucas-Baumann)** · [LinkedIn](https://www.linkedin.com/in/lucas-baumann1/)
