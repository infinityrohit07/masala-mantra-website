# MasalaMantra

> **Where fire meets finesse.** Ancient spice routes reimagined. Every dish begins with whole spices, hand-ground to order and finished over live flame.

**MasalaMantra** is a modern, responsive, and visually stunning restaurant website built using Semantic HTML5, Vanilla CSS, and Vanilla JavaScript. It delivers an immersive, premium dining experience online, featuring a modern Indian kitchen aesthetic, interactive menu filters, tiered membership packages, and a stylized customer portal.

---

## Table of Contents

1. [Features](#-features)
2. [Tech Stack](#-tech-stack)
3. [Folder Structure](#-folder-structure)
4. [Getting Started](#-getting-started)
5. [Key Design Choices](#-key-design-choices)
6. [Interactive Components](#-interactive-components)
7. [Screenshots & UI Showcase](#-screenshots--ui-showcase)
8. [GitHub Repository Details](#-github-repository-details)

---

## Features

- **📱 Fully Responsive Design**: Seamless viewing experience across mobile devices, tablets, and wide-screen monitors using CSS Grid, Flexbox, and fluid typography.
- **🍔 Interactive Sidebar Menu**: Sleek, slide-in off-canvas navigation sidebar for mobile devices.
- **🍽️ Interactive Menu Filter**: Dynamic category tabs (All, Starters, Mains, Breads, Desserts) to easily browse through the culinary offerings.
- **🏷️ Curated Recipe Tags**: Visual indicators for dishes including `SPICY`, `VEGETARIAN`, and `CHEF'S PICK`.
- **👑 Tiered Membership Plan**: Three custom table rituals (*Spice Circle*, *Flame Table*, *Royal Rasoi*) detailed with pricing, perks, and direct action items.
- **🔑 Premium Customer Portal**: A separate, fully responsive Member Access login page (`login.html`) featuring Google/Facebook social integration, styled forms, and interactive inputs.
- **✨ Rich Modern Aesthetics**: Dark-mode primary layout incorporating warm earthy tones (`#1a1208` chocolate and `#fc8f0b` amber flame highlights), elegant typography (Playfair Display + Inter), subtle box-shadows, and micro-interactions.

---

## Tech Stack

- **Markup**: [HTML5](https://developer.mozilla.org/en-US/docs/Web/HTML) (Semantic elements like `<nav>`, `<section>`, `<main>`, `<footer>`, `<header>`)
- **Styling**: [CSS3](https://developer.mozilla.org/en-US/docs/Web/CSS) (Vanilla CSS featuring Custom variables, Flexbox, CSS Grid, Media Queries, Custom transitions/animations, Google Fonts integration)
- **Icons**: [Font Awesome 7.0.1](https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css)
- **Logic**: [Vanilla JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) (ES6+ DOM manipulation and event handlers)

---

## Folder Structure

```text
RecipePageWebsite/
├── assests/          # Directory containing local high-res recipe & branding images
├── index.html        # Main landing page for MasalaMantra
├── login.html        # Customer portal / Member access page
├── style.css         # Main stylesheet with variables, layout, animations & utility classes
├── script.js         # Navigation, sidebar handling, and tab switching logic
└── README.md         # Documentation file
```

---

## Getting Started

To run this project locally, follow these simple steps:

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/MasalaMantra.git
cd MasalaMantra
```

### 2. Run locally
Since the project is built on pure static assets, you can run it directly:
* Double-click `index.html` to open it in your browser.
* *Or* run a local server (e.g., Live Server extension in VS Code, or python simple server):
  ```bash
  # Python 3
  python -m http.server 8000
  ```
  Then open `http://localhost:8000` in your web browser.

---

## Key Design Choices

* **Color Palette**: Dark, warm luxury. The primary background uses a rich, dark roasted bean tone `#1a1208` paired with fiery amber accents `#fc8f0b` and `#8c4b02`. Card backgrounds feature a soft, warm paper tone `#fffaf2` to contrast and draw attention to menu details.
* **Typography**: Hybrid pairing. Hand-picked serif typeface `Playfair Display` is used for headers and titles to convey a high-class, artisan culinary legacy. Modern sans-serif `Inter` is utilized for clean, highly readable body descriptions.
* **Micro-interactions**: Understated zoom-on-hover effects for cards and imagery, alongside transition animations on buttons, navigation items, and social media handles.

---

## Interactive Components

### Mobile Navigation Sidebar
The site is built with a responsive navigation system. On screen sizes below `768px`, the horizontal navbar links collapse, and a hamburger icon (`.menu-btn`) appears. Clicking the menu button slides the sidebar from the right. Clicking the close button (`.close-btn`) or clicking any link inside the sidebar slides it back off-screen.

### Menu Tab Switcher
The category tabs (All, Starters, Mains, Breads, Desserts) respond instantly to user clicks, toggling `.active` states smoothly using Vanilla JavaScript.