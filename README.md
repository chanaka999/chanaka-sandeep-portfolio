# Chanaka Sandeep - Personal Portfolio Website

A modern, responsive, and blazing-fast single-page personal portfolio designed for **Chanaka Sandeep**, Industrial Information Technology Undergraduate at Uva Wellassa University of Sri Lanka.

Built with **React**, **Tailwind CSS**, and modern component architecture featuring a sleek, professional **stealth dark theme** (`#090a0d` / `#0e1117`) accented with **subtle crimson/red** highlights.

---

## 🚀 Instant Preview (Zero Dependencies Needed)

You can preview the website **immediately** right now without installing Node.js or any build tools:
1. Double-click `index.html` in macOS Finder (or right-click → Open With Google Chrome / Safari).
2. The entire portfolio runs natively with React 18 and Tailwind CSS!

---

## 📁 Project Architecture & Components

The codebase is organized cleanly for production maintainability:

```text
PORTPOLIO/
├── index.html                   # Standalone instant-previewable React + Tailwind app
├── package.json                 # Project dependencies & scripts (Vite, React, Lucide)
├── vite.config.js               # Vite bundler configuration
├── tailwind.config.js           # Custom stealth color palette & crimson glow extensions
├── postcss.config.js            # PostCSS configuration
├── README.md                    # Documentation & deployment guide
└── src/
    ├── main.jsx                 # React root renderer
    ├── App.jsx                  # Master single-page app with scroll-spy navigation
    ├── index.css                # Global styles, scrollbar, stealth grid patterns
    ├── data/
    │   └── portfolioData.js     # Centralized bio, skills, project specs, links
    └── components/
        ├── Navbar.jsx           # Fixed stealth navbar with active indicators & mobile drawer
        ├── Hero.jsx             # Headline, UWU subtitle, CV & Contact CTAs, quick metric cards
        ├── About.jsx            # Academic bio, BA/QA focus, Chanaka Enterprises leadership
        ├── Skills.jsx           # Categorized visual skill tags with interactive filtering
        ├── Projects.jsx         # 3-card structural project grid with detailed spec modal
        ├── Contact.jsx          # Interactive contact form with validation & direct info
        └── Footer.jsx           # Social links (LinkedIn, GitHub, Email) & back-to-top
```

---

## 🎨 Theme & Design Philosophy

- **Stealth Dark Palette**: Built on deep obsidian blacks (`#090a0d`) and slate charcoals (`#0e1117`, `#141720`) with fine `border-white/10` delineation.
- **Crimson Accents**: High-contrast, elegant red/crimson accents (`#e11d48`, `#be123c`) for primary buttons, active state indicators, hover rings, and ambient radial glow.
- **Typography**: Clean system sans-serif (`Inter`) paired with technical monospace accents (`JetBrains Mono`).
- **Responsive**: 100% fluid grid layout optimized from mobile screens to ultra-wide desktop monitors.

---

## 🛠️ Included Sections

1. **Hero Section**:
   - Headline: *"Hi, I'm Chanaka Sandeep"*
   - Sub-headline: *"Industrial Information Technology Undergraduate at Uva Wellassa University"*
   - Call to Action: "Download CV" and "Contact Me" buttons.
   - Quick structural highlight cards (Academic, QA & BA, Agile, Chanaka Enterprises).

2. **About Me**:
   - Professional bio showcasing Industrial IT, Business Analysis, Manual QA, and UI/UX Design.
   - Highlights the entrepreneurial mindset and practical problem-solving gained through founding and operating **Chanaka Enterprises** (structural metal fabrication).

3. **Skills Section**:
   - Clean visual tag badges with proficiency levels and category filter pills:
     - **Tech Skills**: Web Development, PHP, MySQL, Basic React, HTML5/CSS3, Tailwind CSS, REST APIs, Git.
     - **Professional Skills**: Manual QA, UI/UX Design, Business Analysis, Agile/Scrum, Requirement Gathering, Test Case Design, Wireframing, Risk Assessment.
     - **Other & Leadership**: Entrepreneurship, Structural Fabrication, Resource & Budget Allocation, Client Relations, Operational Management.

4. **Projects Portfolio**:
   - **Student Boarding Accommodation Platform**: Web-based university housing marketplace with multi-role login, filters, and verified listings.
   - **Business Billing & Revenue Tracking App**: Android utility featuring automated messaging, daily cash flow tracking, and receipt generation.
   - **Chanaka Enterprises**: Founder operations of structural metal construction, blueprint design, load-bearing estimation, and contract execution.
   - Includes interactive **"View Specifications"** deep-dive modal.

5. **Contact Section & Footer**:
   - Interactive contact form with input validation and feedback state.
   - Direct contact cards (Email, UWU Location, 24h Response Window).
   - Minimalist footer with social icon placeholders for **LinkedIn**, **GitHub**, and **Email**, plus back-to-top smooth scrolling.

---

## 💻 Running with Node.js & Vite (Optional)

Once Node.js (v18+) is installed on your Mac:

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Build for production
npm run build
```

---

## 🌐 Free One-Click Deployment

You can deploy this site in under 2 minutes:
- **Vercel / Netlify**: Connect your GitHub repository and click **Deploy**.
- **GitHub Pages**: Go to repository **Settings** → **Pages** → select `main` branch.
