# Emergency Alert — Landing Page

AI-powered emergency sound detection landing page built with Next.js 14 + Tailwind CSS.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Deploy to Vercel (Free)

### Option 1: Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option 2: GitHub → Vercel
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → "New Project"
3. Import your GitHub repo
4. Click **Deploy** — done!

## 🎨 Design

- **Primary color**: Sage green (`#7A9E7E`, `#4E7354`, `#2D4F31`)
- **Typography**: Syne (headings) + DM Sans (body)
- **Sections**: Hero → App Preview → Features → How It Works → Download → Footer

## 📱 Sections

| Section | Description |
|---------|-------------|
| Hero | Title, subtitle, sound tags, CTA buttons, 3 phone mockups |
| App Preview | 2 mockups + 3 feature highlights |
| Features | 4 cards — AI Detection, Alerts, Background, Lightweight |
| How It Works | 3 numbered steps |
| Download | QR placeholder + App Store / Google Play buttons |
| Footer | Brand + contact email |

## 🔧 Customization

- Replace the QR code placeholder in `app/page.tsx` (the `#download` section)
- Update the contact email in the footer
- Add real App Store / Google Play links to the `<a href="#">` buttons

## 📁 Structure

```
emergency-alert/
├── app/
│   ├── layout.tsx     # Root layout with fonts & metadata
│   ├── page.tsx       # All page sections (single file)
│   └── globals.css    # Tailwind + custom animations
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
└── package.json
```
