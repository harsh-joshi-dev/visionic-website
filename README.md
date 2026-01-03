# Visionic Technologies Website

Enterprise-grade website for Visionic Technologies built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Deployment:** Vercel

## 📋 Features

- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ SEO optimized with metadata, sitemap, and robots.txt
- ✅ Modern, enterprise-grade UI/UX
- ✅ Subtle animations with Framer Motion
- ✅ Fast loading and optimized performance
- ✅ Accessibility friendly
- ✅ Clean URL structure

## 🏗️ Project Structure

```
├── app/
│   ├── about/          # About Us page
│   ├── contact/        # Contact page with form
│   ├── industries/     # Industries page
│   ├── process/        # Process page
│   ├── privacy/        # Privacy Policy
│   ├── services/       # Services pages
│   ├── technologies/   # Technologies page
│   ├── terms/          # Terms & Conditions
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   ├── globals.css     # Global styles
│   ├── sitemap.ts      # Sitemap generation
│   └── robots.ts       # Robots.txt
├── components/
│   ├── Navbar.tsx      # Navigation component
│   ├── Footer.tsx      # Footer component
│   ├── Button.tsx      # Button component
│   ├── Section.tsx     # Section wrapper components
│   └── ServicePageTemplate.tsx  # Service page template
└── public/             # Static assets
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd visionic-website
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Build & Deploy

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Deploy to Vercel

1. Push your code to GitHub
2. Import the project in Vercel
3. Connect your domain: visionictech.com
4. Deploy!

The site will automatically deploy on every push to the main branch.

## 🎨 Design System

### Colors

- **Primary:** Deep Blue (#1e40af)
- **Secondary:** Charcoal (#1f2937)
- **Accent:** Teal (#0d9488)

### Typography

- **Headings:** Poppins
- **Body:** Inter

## 📄 Pages

- **Home** - Hero, services, trust points, industries, process overview, CTA
- **About** - Company overview, mission, vision, values, leadership message
- **Services** - Service listing and individual service pages (6 services)
- **Industries** - Industries we serve
- **Technologies** - Technology stack
- **Process** - Delivery methodology
- **Contact** - Contact form and information
- **Privacy Policy** - Privacy policy
- **Terms & Conditions** - Terms and conditions

## 🔧 Configuration

### Domain

Update the domain in:
- `app/layout.tsx` (metadataBase)
- `app/sitemap.ts` (baseUrl)
- `app/robots.ts` (sitemap URL)

### Email

Update contact email in:
- `app/contact/page.tsx`
- `components/Footer.tsx`
- Legal pages

## 📝 License

Copyright © 2024 Visionic Technologies. All rights reserved.

## 📧 Contact

Email: hello@visionictech.com  
Website: https://visionictech.com

