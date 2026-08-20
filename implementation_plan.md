# Premium Animated Developer Portfolio Implementation Plan

We will build a high-end, cinematic, and responsive developer portfolio website using React + Vite. The website will incorporate smooth scrolling via Lenis, advanced animations with GSAP and ScrollTrigger, a custom cursor, magnetic button effects, floating toolkit elements, a modern timeline, and layered organic shapes in the background.

---

## Proposed Component Architecture

We will create a modular React structure:

```text
src/
├── components/
│   ├── CustomCursor/     # Central Custom Cursor (dot + ring) with hover scaling
│   ├── Navbar/           # Floating blur sticky pill navbar with mobile hamburger overlay
│   ├── Hero/             # Large typography, CTAs, and organic parallax backdrop shapes
│   ├── About/            # Word-by-word reveal text, numeric counters animating on scroll
│   ├── Projects/         # Vertical/Horizontal scroll display with editorial 3D-tilt cards
│   ├── Skills/           # Interactive skill pills with custom micro-tooltips
│   ├── Toolkit/          # Technical toolkit with floating card ecosystem (magnetic pause)
│   ├── Journey/          # Vertical timeline with scroll-progress path drawing
│   ├── Resume/           # Glass card CTA, magnetic resume button with background layers
│   ├── Contact/          # Glass contact form with animated focus states & success animation
│   └── Footer/           # Minimal footer with active project availability indicator
├── hooks/
│   └── useMagnetic.js    # React hook using GSAP to achieve responsive magnetic hover effects
├── data/
│   ├── projects.js       # Structured portfolio data (AI, Web, Full Stack, UI/UX)
│   ├── skills.js         # Grouped skill definitions
│   └── tools.js          # Toolkit list and positions
├── App.jsx               # Combines Lenis, active sections tracker, and page layouts
├── index.css             # Main styling, custom properties, typography importing, page-level animation rules
└── main.jsx              # App entry point
```

---

## Proposed Color Palette & Styles

We will set up CSS variables in `index.css` representing the primary theme:
- **Deep Navy** (`#0B162A`): Background and layout depth
- **Dark Navy** (`#1B263B`): Card backgrounds, hover states
- **Muted Navy/Purple** (`#2A2D40`): UI containers, glass border outlines
- **Slate Purple** (`#4A4959`): Decorative text, subheaders
- **Soft Gray** (`#83828A`): Paragraphs, secondary items
- **Light Gray** (`#BCBCBC`): Tooltips, tags, borders
- **White** (`#FFFFFF`): Primary headings and typography

### Graphic Elements
We will build:
1. **Background Noise/Grain Overlay**: A subtle CSS pseudo-element overlay with static/moving grain logic to enhance cinematic quality.
2. **Layered Parallax Gradients**: 4-5 blurred blob containers placed at absolute positions, shifting slightly based on scroll and cursor paths.
3. **Glassmorphism**: Combination of `backdrop-filter: blur()`, thin translucent borders, and radial gradients representing glowing shadows.

---

## Proposed Changes

All files will be created under `d:\portfolio` since the directory is currently empty.

### Project Setup
#### [NEW] [package.json](file:///d:/portfolio/package.json)
Initializes React, Vite, and necessary dependencies:
- Packages to install: `gsap`, `@gsap/react`, `lenis`, `lucide-react`.

#### [NEW] [vite.config.js](file:///d:/portfolio/vite.config.js)
Standard Vite setup with React support.

#### [NEW] [index.html](file:///d:/portfolio/index.html)
Main HTML wrapper. Imports fonts like **Space Grotesk** and **Inter** from Google Fonts.

### Global CSS & Entry
#### [NEW] [index.css](file:///d:/portfolio/index.css)
Defines CSS variables, root layout, typography styling, utility classes, grain overlays, custom cursor styling, custom reset, scrollbar hides, and custom shape layouts.

#### [NEW] [main.jsx](file:///d:/portfolio/main.jsx)
React DOM client root renderer.

#### [NEW] [App.jsx](file:///d:/portfolio/App.jsx)
Root layout container. Houses the `ReactLenis` wrapper and loads all sections: CustomCursor, Navbar, Hero, About, Projects, Skills, Toolkit, Journey, Resume, Contact, and Footer.

### Components
#### [NEW] [CustomCursor.jsx](file:///d:/portfolio/components/CustomCursor/CustomCursor.jsx)
Custom HTML cursor tracking mouse. Contains a central dot and surrounding ring. We use custom event listeners or state triggers to scale, animate, and change text overlays (e.g., "VIEW", "LINK") on hover of specific selectors.

#### [NEW] [Navbar.jsx](file:///d:/portfolio/components/Navbar/Navbar.jsx)
Glass floating navigation pill. Responsive behavior: collapses into a beautiful hamburger toggle on mobile triggers that opens a staggered full-screen menu overlay page.

#### [NEW] [Hero.jsx](file:///d:/portfolio/components/Hero/Hero.jsx)
Hero screen containing the animated organic shapes backdrop (layered blobs), space badge, primary title ("I BUILD DIGITAL EXPERIENCES THAT FEEL ALIVE."), clean descriptions, and magnetic button links.

#### [NEW] [About.jsx](file:///d:/portfolio/components/About/About.jsx)
Word/letter reveal animations on viewport entry. Includes animated counter blocks counting up project stats dynamically.

#### [NEW] [Projects.jsx](file:///d:/portfolio/components/Projects/Projects.jsx)
A grid of editorial-style project items. Features smooth GSAP entrance reveals. Each project card features a subtle 3D hover tilt component based on cursor offsets and slow zoom-in on background pictures.

#### [NEW] [Skills.jsx](file:///d:/portfolio/components/Skills/Skills.jsx)
Grouped technology labels. Instead of typical percentage bars, they are custom interactive pills with glowing gradients and micro-tooltips.

#### [NEW] [Toolkit.jsx](file:///d:/portfolio/components/Toolkit/Toolkit.jsx)
Technical toolkit. Represents cards floating in a slowly swaying orbit layout around a glowing center node. Hovering on any card halts its floating flow, expands it slightly, and displays tooltip information.

#### [NEW] [Journey.jsx](file:///d:/portfolio/components/Journey/Journey.jsx)
Vertical chronological representation of education, experiments, and certifications. Features a central SVG timeline path that draws/animates dynamically as the page is scrolled down.

#### [NEW] [Resume.jsx](file:///d:/portfolio/components/Resume/Resume.jsx)
Sophisticated glass-card wrapper containing details and resume access/downloads. Uses magnetic buttons.

#### [NEW] [Contact.jsx](file:///d:/portfolio/components/Contact/Contact.jsx)
Contact form using custom glass inputs, floating focus labels, border color glows, and state handling (displaying a beautiful post-submit success animation).

#### [NEW] [Footer.jsx](file:///d:/portfolio/components/Footer/Footer.jsx)
Sticky/fixed active indicator and footer links.

### Hooks & Data
#### [NEW] [useMagnetic.js](file:///d:/portfolio/hooks/useMagnetic.js)
Custom hook that translates mouse move offsets on button elements into GSAP spring-like movements. Can be attached to any button or pill wrapper.

#### [NEW] [data files](file:///d:/portfolio/data/projects.js)
Stores organized lists of projects, skills, and tools to feed components.

---

## Open Questions

> [!IMPORTANT]
> **1. Tailwind CSS vs. Clean Vanilla CSS**
> The prompt mentions "Tailwind CSS or clean CSS". Our standard design guidelines recommend using Vanilla CSS for maximum flexibility and absolute custom code control unless explicitly requested. 
> * Do you prefer we set up **Tailwind CSS** (if so, which version: v3 or v4?) OR should we construct a robust, high-end **Vanilla CSS System**? (Vanilla CSS fits the organic blurred layers, custom canvas shaders, overlays, and specific glassmorphism styling extremely well and natively).
>
> **2. JavaScript vs. TypeScript**
> Do you prefer standard JavaScript (React + Vite) or TypeScript (React + TypeScript)? Standard JavaScript allows rapid scripting of complex custom mouse animations and coordinates without verbose styling types, but TypeScript is also fully supported.

---

## Verification Plan

### Automated Run Checks
1. Compile the Vite application: `npm run build`.
2. Start local dev server: `npm run dev`.

### Manual Interaction and Browser Checks
We will open a browser subagent and verify the following visual details:
- **Lenis Scroll**: Smooth scroll behavior without jagged/jumpy sections.
- **ScrollTrigger**: Elements fade, slide up, and draw lines correctly as scroll progress advances.
- **Custom Cursor**: Ring expands on links/buttons, changes overlay label on project cards.
- **Interactive Toolkit**: Hovering lists stops floating animations and triggers scaling and tooltips.
- **Magnetic Buttons**: Center of buttons offset smoothly towards the cursor when hovered.
- **Responsive Stack**: Viewport responsiveness down to iPhone-sized layouts (disable desktop custom cursor, convert horizontal layouts to stacked blocks).
