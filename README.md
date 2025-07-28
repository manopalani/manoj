# Manoj P — Personal Portfolio

A premium, interactive personal portfolio website built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **shadcn/ui**-inspired components.

## 🚀 Features

- ✅ Modern glassmorphism UI with dark/light mode
- ✅ Particle background with canvas animation
- ✅ Custom animated cursor
- ✅ Scroll progress indicator
- ✅ Typing animation in hero
- ✅ Animated skill progress bars
- ✅ Interactive experience timeline
- ✅ Project cards with category filtering
- ✅ Animated tech stack marquee
- ✅ Contact form (ready to wire EmailJS)
- ✅ Smooth Framer Motion transitions throughout
- ✅ SEO optimised with JSON-LD structured data
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Scroll-to-top button
- ✅ Loading screen animation

## 🛠 Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide Icons**
- **react-type-animation**
- **react-countup**
- **next-themes**

## 📁 Folder Structure

```
portfolio/
├── app/
│   ├── layout.tsx        # Root layout with metadata & fonts
│   └── page.tsx          # Main page (composes all sections)
├── components/
│   ├── layout/           # Navbar, Footer, Cursor, Loading...
│   ├── sections/         # Hero, About, Skills, Experience...
│   └── ui/               # Reusable components
├── lib/
│   └── data.ts           # 🎯 ALL your content lives here
├── styles/
│   └── globals.css       # Global styles & CSS variables
└── types/
    └── index.ts          # TypeScript types
```

## 🏁 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Update your content

Edit **`lib/data.ts`** — all portfolio data is in one place:

- `personalInfo` — name, email, location, links, about text
- `experiences` — work history
- `projects` — project cards
- `skills` — skill levels
- `education` — academic background
- `certifications` — professional certificates
- `achievements` — notable accomplishments
- `testimonials` — recommendations

Look for `// [EDIT]` comments to find fields that need your real info.

### 4. Add your photo

Place your photo at `public/avatar.png`. The Hero section will automatically display it.

### 5. Add your resume

Place your resume at `public/resume.pdf`.

### 6. Wire up the contact form (optional)

The contact form is built and styled. To make it functional:

1. Create a free account at [emailjs.com](https://www.emailjs.com)
2. Install: `npm install @emailjs/browser`
3. Replace the `handleSubmit` function in `components/sections/Contact.tsx` with EmailJS integration.

### 7. Build for production

```bash
npm run build
npm start
```

### 8. Deploy

Deploy instantly to [Vercel](https://vercel.com):

```bash
npx vercel
```

## 🎨 Customisation

### Colors

Edit CSS variables in `styles/globals.css`:
- `--primary` — main accent (currently violet)
- `--accent` — secondary accent (currently cyan)

### Fonts

Change fonts in `app/layout.tsx` (Google Fonts via `next/font`).

## 📝 Notes

- All `// [EDIT]` comments in `lib/data.ts` mark fields to personalise
- Testimonial section uses placeholder data — update with real LinkedIn recommendations
- Project images go in `public/projects/`
- The portfolio is SEO-ready with Open Graph tags and JSON-LD structured data

## 📄 License

MIT — use freely for your personal portfolio.
