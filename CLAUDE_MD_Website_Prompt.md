# CLAUDE.md — AI & Automation Consulting Website

## Project Overview

Build a modern, fast, professional single-page marketing website for my AI and automation consulting business. This is a personal brand site — I'm a solo operator based in **Stony Plain, Alberta, Canada** (just west of Edmonton) offering AI agent development, business automation, and analytics strategy services to mid-market Canadian businesses, particularly manufacturers, distributors, and service companies with dealer networks.

**Tone:** Approachable but technically credible. Canadian. Not corporate-slick — more "the technical guy you wish you had on staff." I want it to feel like hiring a person, not an agency. Warm, direct, no buzzword soup.

**Tech Stack:**
- **React + Vite + TypeScript** (I'm familiar with this stack)
- **Tailwind CSS** for styling
- **Deploy to Netlify** (I already have an account at netlify.com)
- **No backend needed** — this is a static marketing site
- Mobile-first responsive design
- Fast, accessible, SEO-optimized

---

## Brand Identity

### About Me
- **Name:** Phil Edey
- **Title:** AI & Automation Strategist
- **Location:** Stony Plain, Alberta (serving Western Canada, remote-capable nationally)
- **Background:** Head of Business Analytics & AI Strategy at a major Canadian hot tub manufacturer (Arctic Spas / Blue Falls Manufacturing). I run all BI, CRM, AI strategy, and dealer technology for a network of 200+ dealers and ~15 corporate stores across North America. Team of one — I design, build, and operate the full stack.
- **Personality:** Builder, not a talker. I ship working systems, not slide decks. I grew up in tech operations and moved into AI strategy by solving real problems for a real business. I live on an acreage outside Stony Plain with my family.

### Visual Design
- **Primary colour:** Deep navy/dark blue (#1a2332 or similar) — professional, trustworthy
- **Accent colour:** A warm amber/gold (#d4913b or similar) — approachable, Canadian warmth
- **Secondary:** Clean whites and light greys for contrast
- **Typography:** Clean sans-serif. Inter or similar. No trendy display fonts.
- **Aesthetic:** Clean, spacious, modern but grounded. Think "senior consultant's site" not "startup landing page." No gradients, no glassmorphism, no dark mode toggle. Light background, dark text, amber accents for CTAs and highlights.
- **Photography:** Use placeholder divs for now where photos would go (headshot, office/workspace). Add alt text descriptions. I'll add real photos later.
- **No stock photos.** No generic "person pointing at whiteboard" images. Use subtle geometric patterns or clean whitespace instead.

---

## Site Structure (Single Page, Scroll Sections)

### 1. Hero Section
- Headline: Something like "I build AI systems that actually work." or "Your operations deserve better than spreadsheets and gut feel."
- Subheadline: Brief positioning — AI agents, automation, and analytics for Canadian manufacturers and service businesses.
- Location callout: "Based in Stony Plain, AB — serving Western Canada and beyond"
- Primary CTA: "Let's Talk" (scrolls to contact section)
- Secondary CTA: "See What I Build" (scrolls to case studies)
- Subtle background — maybe a very faint topographic/contour pattern (Canadian landscape feel) or clean geometric lines. Nothing distracting.

### 2. The Problem Section
- Frame the pain points I solve. Short, punchy copy blocks:
  - "Your team is drowning in manual data entry between systems that don't talk to each other."
  - "You're making inventory decisions on gut feel because your data is scattered across 15 stores."
  - "Your warranty claims take 12 days to process. Your dealers are frustrated. Your team is buried."
  - "You know AI could help, but every vendor wants $200K and 18 months."
- Design: Cards or a clean grid. Maybe icons (simple line icons, not cartoons).

### 3. Services Section
Four service offerings, each as a card with icon, title, 2-3 sentence description, and **“Learn more” via an in-page accordion** (expand/collapse in place — no separate detail page).

**Service 1: AI Agent Development**
- Autonomous agents that monitor, analyze, and act on your business data 24/7
- Inventory management, warranty processing, customer service, lead routing
- Built on proven open-source frameworks, deployed on your infrastructure
- "I build agents that work around the clock so your team can focus on what humans do best."

**Service 2: Business Automation**
- End-to-end workflow automation connecting your CRM, POS, ERP, and communication tools
- Zoho ecosystem specialist (CRM, Desk, Books, Mail, Analytics)
- n8n workflow orchestration for complex multi-system processes
- "If your team copies data from one system to another, I can probably eliminate that."

**Service 3: Analytics & BI Strategy**
- Centralized reporting across multi-location operations
- KPI dashboards, inventory intelligence, sales performance tracking
- Data quality audits and remediation
- "You can't manage what you can't measure. I make sure you can measure what matters."

**Service 4: AI Voice & Communication**
- AI-powered phone receptionists and service agents
- 24/7 call handling, appointment scheduling, lead qualification
- Integration with your CRM and ticketing systems
- "Never miss another call. Your AI receptionist works nights, weekends, and holidays."

### 4. How I Work Section
A simple 4-step process:
1. **Discovery** — I learn your operations, your pain points, and your existing systems. No generic questionnaires — I dig into your actual workflows.
2. **Architecture** — I design a solution using the right tools for your situation. I present options with tradeoffs, not a one-size-fits-all pitch.
3. **Build & Pilot** — I build iteratively, starting with a pilot deployment. You see working software in weeks, not months. Real data, real results.
4. **Operate & Optimize** — I don't just build and disappear. Ongoing support, monitoring, and optimization as your business evolves.

Design: Clean numbered steps, maybe a subtle timeline/progress visual. Not a flowchart — just clean sequential layout.

### 5. Results / Case Studies Section
**Important: Keep these anonymized but specific.** Use real numbers from my Arctic Spas work, disguised as client outcomes.

**Case Study 1: Inventory Intelligence Agent**
- "A Canadian manufacturer with 15 retail locations and 4,800+ SKUs had no centralized inventory visibility."
- Built an autonomous AI agent that monitors 50,000 inventory positions across all stores
- Identified 719 critical issues on Day 1 (negative inventory, stockouts, stale POs)
- Reduced inventory blind spots from "we don't know" to real-time alerts within 2 weeks
- Tech: Raspberry Pi 5, Lightspeed Retail API, AI agent framework, RingCentral alerts

**Case Study 2: Warranty Pipeline Automation**
- "An OEM processing hundreds of warranty claims monthly through email and spreadsheets."
- Designed a 6-agent AI pipeline: eligibility checking, parts sourcing, approval routing, shipment tracking, reimbursement, and fraud detection
- AI triage engine scores every claim with confidence levels and fraud risk
- Target: 60% reduction in processing time, automated approval for clean low-value claims

**Case Study 3: AI Search Visibility (GEO)**
- "A national brand was invisible to AI search engines — ChatGPT, Perplexity, and Gemini returned competitors instead."
- Built a Generative Engine Optimization strategy targeting 18-20% share of voice
- Implemented schema.org markup, FAQ databases optimized for AI citation, and content architecture
- Tracked results across all major AI platforms with measurable improvement

Design: Cards with a subtle "before → after" structure. Metric callouts in the accent colour. No logos or company names.

### 6. Tech Stack / Tools Section
A clean grid or icon row showing the technologies I work with. Group by category:

- **AI & Agents:** Claude, GPT, OpenClaw, Retell AI, LangGraph
- **Automation:** n8n, Zoho One, Supabase, Apify
- **Platforms:** Lightspeed Retail, RingCentral, Netlify
- **Development:** React, TypeScript, Python, Node.js, PostgreSQL
- **Infrastructure:** Raspberry Pi, UniFi, Home Assistant

Use simple text labels or subtle monochrome logos. Not a wall of colour logos — keep it understated.

### 7. About Section
- Short bio paragraph. Personal, not corporate.
- Something like: "I'm Phil Edey. I run AI and automation strategy for one of Canada's largest hot tub manufacturers — a team of one managing the technology stack across 200+ dealers and 15 corporate stores. I got into this work by solving real problems: inventory chaos across multiple stores, warranty claims buried in email, and dealers who couldn't get the data they needed. Every system I build for clients comes from something I've already built and battle-tested in production."
- Second paragraph: Personal touch. "When I'm not building AI agents, I'm on our acreage west of Edmonton, watching my daughter play competitive volleyball, or tinkering with home automation projects that my family tolerates with varying degrees of enthusiasm."
- Photo placeholder: Headshot area with a placeholder div

### 8. Pricing / Engagement Section
Don't list specific dollar amounts. Instead, frame engagement models:

- **Project-Based:** Fixed-scope builds with clear deliverables. Typically 4-12 weeks. Best for: first AI agent, automation buildout, system integration.
- **Monthly Retainer:** Ongoing optimization, monitoring, and support. Best for: production AI systems that need continuous attention.
- **Strategy Session:** 90-minute deep-dive into your operations and AI readiness. Walk away with a prioritized roadmap and architecture recommendation.

CTA: "Let's figure out the right fit. Book a free intro call."

### 9. Contact Section
- Simple contact form: Name, Email, Company, Message
- Form submits to Netlify Forms (built-in, no backend needed)
- **Netlify Forms deploy checklist:** Include a static `method="POST"` form in built `index.html` with `name="contact"`, `data-netlify="true"`, optional `data-netlify-honeypot="bot-field"`, hidden `form-name` input, and the same field names as the React form so Netlify registers the form at deploy. The SPA form should POST `application/x-www-form-urlencoded` to `/`.
- Also display:
  - Email: (use a placeholder like hello@[yourdomain].com)
  - Location: Stony Plain, Alberta, Canada
  - LinkedIn: (placeholder link)
- "I respond to every message personally. No chatbots. No intake forms. Just me."

### 10. Footer
- Copyright line
- Location
- "Built with AI, operated by a human." (a subtle nod)
- Back to top link

---

## SEO Requirements

- Meta title: "Phil Edey — AI & Automation Strategy | Stony Plain, Alberta"
- Meta description: "AI agent development, business automation, and analytics strategy for Canadian manufacturers and service businesses. Based in Stony Plain, AB."
- Open Graph tags for social sharing
- Semantic HTML (proper heading hierarchy, landmarks, aria labels)
- Schema.org **Person** for Phil Edey
- Schema.org **ProfessionalService** (preferred for a solo consultant when you do not want to publish a full street address; include city/region/country, `areaServed`, and description). Use **LocalBusiness** instead if you publish a complete business address and want maximum local pack alignment.
- Fast page load — lazy load images, minimal JS bundle
- Sitemap.xml and robots.txt

### Local SEO Focus
- Mention "Stony Plain," "Edmonton area," "Western Canada," and "Alberta" naturally in copy
- Service area: Edmonton, Stony Plain, Spruce Grove, Sherwood Park, Red Deer, Calgary, and remote across Canada
- Include "Canadian" in messaging where natural — "Canadian manufacturers," "Canadian businesses"

---

## Technical Requirements

- **Accessibility:** WCAG 2.1 AA compliant. Proper contrast ratios, keyboard navigation, screen reader compatible.
- **Performance:** Target 90+ Lighthouse score. Minimal dependencies. No heavy animation libraries.
- **Analytics-ready:** Include a placeholder for Google Analytics 4 or Plausible (just the script tag location, I'll add the ID later).
- **Favicon:** Generate a simple favicon — maybe "PE" initials in the accent colour, or a simple geometric mark.
- **404 page:** Simple, friendly, links back to home.

---

## File Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Header.tsx        # Sticky nav with smooth scroll links
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Problems.tsx
│   │   ├── Services.tsx
│   │   ├── Process.tsx
│   │   ├── CaseStudies.tsx
│   │   ├── TechStack.tsx
│   │   ├── About.tsx
│   │   ├── Pricing.tsx
│   │   └── Contact.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       └── SectionHeading.tsx
├── App.tsx
├── index.css                 # Tailwind imports + custom properties
└── main.tsx
public/
├── favicon.svg
├── robots.txt
├── sitemap.xml
└── _headers                  # Netlify headers for caching
```

---

## Animations & Interactions

- **Keep it subtle.** No parallax, no particle effects, no scroll-jacking.
- Gentle fade-in on scroll for section content (use Intersection Observer, not a library)
- Smooth scroll for nav links
- Hover states on cards and buttons (slight lift or colour shift)
- Mobile hamburger menu with clean slide-in

---

## Copy Voice Guidelines

- First person. "I build" not "We build."
- Short sentences. Direct.
- Canadian spelling (colour, favour, analyse).
- No buzzwords: don't say "leverage," "synergy," "paradigm," "disrupt," or "cutting-edge."
- Do say: "build," "ship," "fix," "automate," "solve."
- Specific over general. "50,000 inventory positions" not "large-scale data."
- Occasional dry humour is fine. Don't force it.
- End sections with a soft CTA, not a hard sell.

---

## Deployment

- **Project path:** `AI_consulting/web` (Vite app — run commands from this folder).
- Build command: `npm run build`
- Output directory: `dist`
- Deploy to Netlify via Git push or CLI
- Set up `_redirects` in **`public/`** (copied to `dist/`) for SPA routing: `/* /index.html 200`
- Add `_headers` in **`public/`** for security headers and asset caching (see generated file for example)


---

## What NOT to Build

- No blog (yet — I'll add one later if needed)
- No authentication or user accounts
- No database or backend
- No chatbot widget
- No pricing calculator
- No testimonials section (I don't have client testimonials yet — I'll add this when I do)
- No dark mode toggle
- No multi-language support
