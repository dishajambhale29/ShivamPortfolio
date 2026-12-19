# Shivam® — Premium Graphic Designer Portfolio Website

A bold, editorial, Creative Brutalist + Minimalist graphic designer portfolio built strictly with **HTML5**, **CSS3**, and **Vanilla JavaScript** — zero frameworks, zero build step, fully responsive from `320px` to `1920px`.

## Design System

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg-paper` | `#F7F6F2` | Primary canvas background |
| `--ink` | `#171717` | Primary typography, borders, brutalist shadows |
| `--accent-lime` | `#C7FF3D` | Primary highlight, active states, availability pill |
| `--accent-orange` | `#FF7043` | Secondary highlight, stickers, badges |
| `--accent-blue` | `#3155FF` | Interactive focus, serif callouts, UI/UX accents |
| `--white` | `#FFFFFF` | Card surfaces & modal fields |

Typography pairs **Syne** (bold brutalist display), **Instrument Serif** (editorial italic contrast), **Space Grotesk** (clean geometric body), and **Space Mono** (metadata stamps & labels), with graceful system fallbacks.

## Folder Structure

```text
Protfoliowebsite/
├── index.html                  # Semantic single-page portfolio with all 11 sections
├── assets/
│   ├── Disha-CV.html           # Print/Save-as-PDF styled downloadable CV
│   ├── images/                 # Bespoke studio photography & project mockups
│   ├── icons/                  # Reserved for optional custom icon assets
│   └── fonts/                  # Reserved for optional self-hosted font files
├── css/
│   ├── style.css               # Design tokens, base reset & section layouts
│   ├── components.css          # Buttons, skill rings, modal, WhatsApp panel, cursor
│   ├── animations.css          # Keyframes, scroll reveals & prefers-reduced-motion
│   └── responsive.css          # Breakpoint refinements (320px → 1920px)
├── js/
│   ├── main.js                 # Entry point orchestrator with error isolation
│   ├── navigation.js           # Sticky navbar, active spy, mobile drawer, smooth scroll
│   ├── portfolio.js            # 9 projects, category filtering & modal image gallery
│   ├── animations.js           # Preloader, IntersectionObserver reveals, process stepper, cursor
│   ├── testimonials.js         # Slider with arrows, dots, keyboard & touch swipe
│   └── contact.js              # Form validation, WhatsApp click-to-chat & mailto fallback
└── README.md
```

## Key Features

- **11 Complete Sections**: Sticky Navbar, Full-Screen Hero, About Me, Selected Works, Portfolio Categories, 7 Services, Interactive 4-Step Creative Process, Experience & Skills, Testimonials Slider, Validated Contact Form, and Footer.
- **9 Curated Portfolio Projects** spanning all 8 disciplines: Branding, Logo Design, Social Media Design, Poster Design, Packaging Design, UI/UX Design, Illustration, and Print Design.
- **Project Detail Modal**: Multi-view gallery switcher (Hero Showcase, Detail Close-Up, Color & System Board), deliverables, palette swatches, previous/next project navigation, keyboard controls (`←`, `→`, `ESC`), and "Start Similar Project" auto-fill.
- **Service Auto-Selection**: Clicking any service card's booking CTA scrolls smoothly to `#contact` and pre-selects that service inside the form dropdown.
- **Interactive Creative Process**: Clickable / arrow-key accessible 4-step breakdown (`Discover → Strategy → Design → Deliver`).
- **Accessibility & Motion**: Skip-to-content link, ARIA labels/roles, visible focus states, lazy-loaded images, inline SVG fallbacks, and full `prefers-reduced-motion` support.
- **Custom Cursor**: Desktop-only magnetic cursor (`pointer: fine`) displaying `VIEW`, `EXPLORE`, `CHAT`, `OPEN`, `SEND`, or `MAIL`.

## WhatsApp & Contact Configuration

Open `js/contact.js` and edit **one single configuration object** at the top of the file:

```js
const CONTACT_CONFIG = {
  whatsappNumber: '919876543210', // Country code + number ONLY (no '+' or spaces)
  designerEmail: 'hello@dishastudio.design',
  designerName: 'Disha'
};
```

### Important Note on WhatsApp Delivery

Because this is a **frontend-only** website (pure HTML, CSS, and JavaScript), submitting the contact form uses WhatsApp Click-to-Chat (`https://wa.me/<NUMBER>?text=<ENCODED_MESSAGE>`):

1. It validates all fields inline (name, email format, 10–15 digit phone, service, budget, message).
2. It opens WhatsApp Web or Mobile with your inquiry pre-filled.
3. **The visitor must press Send inside WhatsApp** — the website never falsely claims the message was already delivered.
4. A **mailto fallback** and **Copy Message** button are included in case WhatsApp is blocked or unavailable.

> To send automatic background WhatsApp notifications without user action, connect this form to a backend server (Node.js, Python, or serverless function) integrating the official **WhatsApp Business Cloud API**.

## Running Locally

Simply open `index.html` in your browser, or serve the folder locally:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customization Checklist

- Replace placeholder email & WhatsApp number in `js/contact.js` (and fallback `href` attributes in `index.html`).
- Update social profile links (Instagram, Behance, Dribbble, LinkedIn) in the mobile drawer and footer of `index.html`.
- Swap `assets/images/*.jpg` with your own photography or project mockups (keep filenames or update paths in `index.html` and `js/portfolio.js`).
- Edit `assets/Disha-CV.html` with your personal resume details (visitors can print/save as PDF directly).
- Customize projects inside the `PROJECTS` array in `js/portfolio.js` and client reviews inside `TESTIMONIALS` in `js/testimonials.js`.
