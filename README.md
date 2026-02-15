# Hyrup Frontend Assignment

A pixel-perfect, responsive recreation of the [Hyrup](https://hyrup.in) landing page, built with **React**, **Vite**, and **Tailwind CSS**.

🔗 **Live Demo**: [Link to website](https://hyrupfrontend.vercel.app/)

---

## 🚀 Tech Stack & Rationale

-   **React + Vite**: Chosen for component-based architecture, fast development server, and optimized production build.
-   **Tailwind CSS**: Used for rapid styling, utility-first approach, and easy configuration of the custom Hyrup design system (colors, spacing, typography).
-   **Framer Motion**: Integrated for complex animations (scroll reveals, floating elements) that go beyond standard CSS transitions.
-   **Lenis**: Added for smooth scrolling to mimic the premium feel of the original site.
-   **Lucide React**: Lightweight, consistent icon set.

## 🛠️ Setup Instructions

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/yourusername/hyrup-client.git
    cd hyrup-client
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run locally**:
    ```bash
    npm run dev
    ```

4.  **Build for production**:
    ```bash
    npm run build
    ```

## 🎨 Asset Extraction Strategy

Since no assets were provided, I adopted the following approach:
-   **Images**: Extracted `hyrup-logo.png` and other static assets using browser developer tools (Network tab).
-   **SVGs**: Recreated background patterns (Geometric Backgrounds) using raw SVG code found in the source HTML to ensure perfect scalability and animation fidelity.
-   **Fonts**: Identified `Inter` and `IBM Plex Mono` from computed styles and imported them via Google Fonts.
-   **Colors**: Used an eyedropper tool to extract the exact hex codes for `background` (#bcb7ac), `foreground` (#1a1a1a), and `accent` (#e95d57).

## 💡 Creative Improvements & Bonus Features

Beyond the core requirements, I implemented several enhancements:

1.  **Advanced Animations**:
    -   Custom **SVG animations** (`spin-slow`, `float`, `pulse`) configured in `tailwind.config.js`.
    -   **Scroll-triggered reveals** for text and feature cards using `framer-motion`.

2.  **Modern Interactivity**:
    -   **Smooth Scrolling** via `lenis` for a polished user experience.
    -   **Glassmorphism**: Enhanced card styles with backdrop blur and border transparency.
    -   **Theme Toggle**: Implemented a Dark Mode toggle (functional in Navbar).

3.  **Visual Fidelity**:
    -   Resolved opacity issues by converting CSS variables to RGB channels, allowing for transparent backgrounds like `bg-foreground/5`.

## 🚧 Challenges Faced

-   **Asset Reconstruction**: Recreating the complex background SVG animations without the original files required analyzing the source DOM and porting the SVG code into React components (`BackgroundShapes.jsx`).
-   **Color System**: The initial Hex color variables didn't work with Tailwind's opacity modifiers. I had to refactor the CSS variables to use RGB channels to support classes like `bg-accent/10`.

## PageSpeed Insights
-   **Performance**: 99
-   **Accessibility**: 94
-   **Best Practices**: 100
-   **SEO**: 91
