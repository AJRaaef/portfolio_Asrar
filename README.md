# Mohamed Asrar | Portfolio

A premium, modern, and highly interactive personal portfolio website designed for **Mohamed Asrar**, an Information Technology undergraduate and Web Developer. Built with **React 19**, **Vite 8**, **Tailwind CSS v4**, and **Framer Motion** for smooth, fluid micro-interactions.

Live Demo: [Mohamed Asrar Portfolio](https://portfolio-asrar.vercel.app) *(or your deployed Vercel URL)*

---

## ✨ Key Features

- **🌌 Outer-space Aesthetic**: Sleek, immersive dark mode using deep cosmic hues (`#030014`) paired with vibrant neon violet, cyan, and pink glowing blobs.
- **✨ Fluid Animations**: Smooth page transitions, hover states, float animations, and scroll-linked reveals powered by **Framer Motion**.
- **📱 Responsive & Mobile-first**: Built using modern CSS Grid and Flexbox layouts optimized to look stunning on mobile, tablet, and desktop screens.
- **📁 Organized Sections**:
  - **Hero**: Floating avatar, glowing rings, introduction text, dynamic social CTA buttons, and a downloadable Resume shortcut.
  - **About Me**: Career objective, Academic Focus, Key Strengths, and Interests cards.
  - **Academic Timeline**: Beautiful vertical tree timeline representing educational milestones with GPA and descriptions.
  - **Projects**: Clean card display featuring zoom overlays, tech badges, and quick-links to GitHub code repositories and live demos.
  - **Skills**: Organized group progress charts showcasing proficiency levels in Frontend, Backend, and Tooling.
  - **Certifications**: Showcase for courses and certificates with credential verification IDs.
  - **Contact**: High-fidelity contact form with quick-access cards to email, LinkedIn, and social profiles.

---

## 🛠️ Technology Stack

- **Core Framework**: [React 19 (ES6+)](https://react.dev/)
- **Build Tool**: [Vite 8](https://vite.dev/)
- **Style Engine**: [Tailwind CSS v4](https://tailwindcss.com/) (using the new native `@tailwindcss/vite` plugin)
- **Animation Library**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/) (FontAwesome, SimpleIcons)

---

## 🚀 Getting Started

Follow these steps to run the project locally on your machine.

### Prerequisites

Make sure you have **Node.js** (v18 or higher recommended) and **npm** installed.

### Installation

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/AJRaaef/portfolio_Asrar.git
   cd portfolio_Asrar
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Run the Development Server**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173` to see the site.

4. **Build for Production**:
   ```bash
   npm run build
   ```
   This generates a highly optimized production bundle inside the `dist/` directory.

---

## ⚡ Deployment to Vercel

This project is optimized for direct hosting on [Vercel](https://vercel.com).

### Deployment Steps

1. **Vercel CLI**:
   Run the following command in the project root:
   ```bash
   vercel
   ```
2. **GitHub Integration (Recommended)**:
   - Push your code to a GitHub repository.
   - Log in to your Vercel Dashboard.
   - Click **Add New** > **Project** and select your repository.
   - Choose **Vite** as the Framework Preset.
   - Click **Deploy**.

### Vercel Asset Optimization

> [!IMPORTANT]
> To ensure assets render properly on Vercel without broken paths, all images (`avatar.png`, project mockups, etc.) and PDFs are located in the `public/assets/` directory and referenced as absolute static paths (e.g. `/assets/avatar.png`). This prevents Vite from hashing names, guaranteeing successful asset resolution on production servers.

---

## 📂 Project Structure

```
portfolio_Asrar/
├── public/                 # Static assets (Directly served from root)
│   ├── assets/             # Main images, logos, project mocks
│   ├── favicon.svg         # Tab favicon icon
│   └── resume-placeholder.pdf  # Downloadable resume
├── src/
│   ├── assets/             # Raw developer assets
│   ├── components/         # Modular React components
│   │   ├── About.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── App.jsx             # Main Application Container
│   ├── index.css           # Global custom classes & Tailwind directives
│   └── main.jsx            # DOM entrypoint
├── index.html              # HTML shell
├── vite.config.js          # Vite configuration
└── package.json            # Scripts & project dependencies
```
