# V GROUP — Digital Experiences. Built for Growth.

A complete, high-performance, dark-themed digital agency website built with **React**, **Vite**, **React Router DOM**, **Lucide React**, and **Custom CSS Variables**.

---

## 🚀 Overview

**V GROUP** is a concept digital solutions agency that helps businesses establish and expand their digital presence through website development, UI/UX design, branding, and bespoke technology solutions.

This project delivers a complete, responsive, multi-page website featuring:
- **Design System & Visual Identity**: Dark theme palette (`#090B10`, `#11141C`, `#171B26`), subtle violet accents (`#A78BFA`), refined typography (Plus Jakarta Sans & Inter), and micro-interactions.
- **Routing**: Client-side single page architecture using React Router DOM.
- **Pages**:
  1. **Home (`/`)**: High-impact editorial hero section, introduction, capability previews, featured concept projects, 4-step approach, and CTA.
  2. **About (`/about`)**: Agency story, mission, vision, core values, and guiding design philosophy.
  3. **Services (`/services`)**: In-depth breakdowns for Website Development, UI/UX Design, Branding & Identity, and Digital Solutions, with deliverables, execution processes, and an interactive FAQ accordion.
  4. **Portfolio (`/portfolio`)**: Concept project showcase (NOVA, AUREL, ORBIT, MONO) with dynamic category filtering and full-detail preview modals.
  5. **Contact (`/contact`)**: Interactive inquiry form with live client-side validation, error handling, character counting, and realistic simulated delivery state notice.
  6. **Custom 404 (`*`)**: Minimalist recovery screen with quick return links.
- **Components**: Sticky responsive navbar, mobile drawer menu, accessible project modal, back-to-top button, automatic route scroll-to-top, and dynamic SEO document title/meta handlers.
- **Demonstration Notice**: All projects and contact information are clearly identified as concept showcases.

---

## 🛠️ Technology Stack

- **Framework**: [React 18](https://react.dev/)
- **Build Tool**: [Vite 6](https://vite.dev/)
- **Routing**: [React Router DOM v6](https://reactrouter.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Pure Custom CSS with CSS variables, responsive design, and reduced-motion considerations.
- **Typography**: Google Fonts (*Plus Jakarta Sans*, *Inter*, *JetBrains Mono*)

---

## 📂 Project Structure

```
V-Group-Website/
├── public/
│   ├── favicon.svg          # Stylized V GROUP logo mark
│   ├── robots.txt           # Search crawler directives
│   └── sitemap.xml          # XML sitemap for SEO indexation
├── src/
│   ├── components/
│   │   ├── BackToTop.jsx              # Floating back-to-top button
│   │   ├── Button.jsx                 # Reusable polymorphic button
│   │   ├── FAQAccordion.jsx          # Accessible collapsible accordion
│   │   ├── Footer.jsx                 # Global multi-column footer
│   │   ├── Navbar.jsx                 # Sticky responsive navigation bar
│   │   ├── ProjectCard.jsx            # Interactive portfolio card
│   │   ├── ProjectModal.jsx           # Detailed concept project modal
│   │   ├── ProjectMockupVisual.jsx    # Procedural CSS/SVG mockup visuals
│   │   ├── ScrollToTop.jsx            # Automatic scroll restoration
│   │   ├── SectionHeading.jsx         # Section titles & badges
│   │   └── SEO.jsx                    # Dynamic document title & meta tags
│   ├── data/
│   │   ├── faqs.js                    # Frequently asked questions dataset
│   │   ├── projects.js                # Concept projects & categories
│   │   └── services.js                # Detailed service offerings & steps
│   ├── pages/
│   │   ├── About.jsx                  # About agency, values & philosophy
│   │   ├── Contact.jsx                # Contact form with validation
│   │   ├── Home.jsx                   # Homepage with hero, services, CTA
│   │   ├── NotFound.jsx               # 404 recovery page
│   │   ├── Portfolio.jsx              # Project showcase with category filters
│   │   └── Services.jsx               # In-depth service breakdown & FAQs
│   ├── styles/
│   │   ├── components.css             # Component-level styling & media queries
│   │   ├── global.css                 # Base resets, typography, and layout
│   │   └── variables.css              # Color tokens, fonts, spacing, shadows
│   ├── App.jsx                        # Route configuration & global layout
│   └── main.jsx                       # Application entry point
├── dist/                              # Production build output
├── index.html                         # HTML template with Open Graph & font preconnects
├── package.json                       # Dependencies & script definitions
├── vercel.json                        # SPA routing configuration for Vercel
└── vite.config.js                     # Vite build configuration
```

---

## 💻 Local Development Instructions

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) (v18 or later) installed on your system.

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
```bash
npm run build
```

### 5. Preview Production Build
```bash
npm run preview
```

---

## 🚢 Deployment to Vercel

This repository is pre-configured with `vercel.json` for seamless deployment.

### Option A: Deploy via Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option B: Deploy via Vercel Web Dashboard
1. Push this repository to GitHub / GitLab / Bitbucket.
2. In the Vercel Dashboard, click **Add New Project** and import the repository.
3. Configure the build settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
4. Click **Deploy**. Vercel will build and serve the single page application with seamless client-side routing.

---

## 🔒 Notes on Form Delivery & Backend Integration

The contact form on `/contact` is equipped with:
- Client-side validation for required fields, email formatting, and character limits.
- Realistic loading state feedback.
- Informational notice indicating that this is a frontend demonstration build without a connected backend or email delivery service (e.g. Resend, SendGrid, NodeMailer).

To connect real email delivery in production, integrate a serverless API route or third-party service provider (such as Formspree, Resend, or AWS SES).
