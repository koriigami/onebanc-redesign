# OneBanc App Redesign — Presentation Content

9 slides. Copy-paste ready for Figma frames.

---

## Slide 1: Cover

**Title**: OneBanc App Redesign
**Subtitle**: Home Dashboard · Card Management · Rewards
**Name**: Ketan Damle — Product Designer
**Date**: February 2026

Visual: Dark background (#0A0F0D), emerald-to-gold gradient accent line, 3 screen thumbnails faintly visible behind.

---

## Slide 2: The Problem

**Headline**: Salaried professionals deserve better than 4 fragmented apps

- India's fintech is saturated with consumer-direct payment apps (GPay, PhonePe) and credit-focused platforms (CRED) — none built for salaried professionals
- 119M white-collar workers use 3-5 separate apps for payments, cards, rewards, and salary tracking — none integrated, none optimized for their salary structure
- OneBanc's B2B2C model is unique — salary data is native, rewards are employer-funded, the card is skim-proof — but the current experience doesn't communicate any of this

> "The redesign needs to make OneBanc's invisible advantages visible."

Visual: 2x2 competitive positioning matrix showing OneBanc's white space (top-right: employer-integrated + holistic financial management).

```
        Holistic Financial
        Management
              │
     CRED     │      ★ OneBanc
     Jupiter  │
     Fi       │
              │
  ────────────┼──────────────────
              │
     GPay     │      Zaggle
     PhonePe  │      RazorpayX
     Paytm    │
              │
        Transactional
              │
   Consumer-Direct   Employer-Integrated
```

---

## Slide 3: Why These 3 Screens

**Headline**: Three screens, three value loops

| Home Dashboard | Card Management | Rewards |
|---|---|---|
| **Awareness** | **Security & Control** | **Tangible Benefits** |
| "What do I have? What's coming? How can I grow?" | "My card is safe. I'm in control." | "My employer gives me real perks." |
| Opens the app daily | Builds trust in the platform | Justifies staying on OneBanc |

> "Together, these create a daily engagement cycle: check balance → manage card → earn rewards — each screen reinforces the next."

---

## Slide 4: Home Dashboard

**Headline**: Lead with confidence, not anxiety

Design decisions:
- **Balance + salary countdown ring** — "You're growing" > "You owe." Framing around growth reduces psychological friction of opening a banking app daily
- **AI insight card** ("Restructure HRA to save ₹4,200/mo") — The viral loop trigger. Specific enough to be credible, dramatic enough to be screenshot-worthy
- **Spending bars with category icons** — At-a-glance financial awareness without drilling into transactions
- **Time-aware greeting** — Small detail that makes the app feel personal, not generic

Tradeoff: I considered a transaction-first layout (like most banking apps), but for salaried professionals who check their balance daily, insight-first creates a healthier relationship with the app.

Screen: [Home Dashboard screenshot — right side]

---

## Slide 5: Card Management

**Headline**: Make the skim-proof card's security tangible

Design decisions:
- **3D tilt + decrypt reveal** — OneBanc's card has no printed number/CVV. The decrypt animation (random characters cycling → resolving to real details) makes this security innovation visceral in the digital experience
- **Freeze / Limits / International** — Front-and-center, not buried in settings. This screen is about control. CRED shows "how much you owe." Ours shows "you're in control"
- **Spending donut chart** — Category breakdown gives context to card usage, not just a list of transactions
- **Multi-card hint** (dot indicator + "Add Card") — Designed to scale. The carousel pattern supports 2+ cards without rework

Tradeoff: The decrypt animation adds ~800ms to revealing details. I chose delight over speed here because the reveal IS the security story — rushing it undermines the message.

Screen: [Card Management screenshot — right side]

---

## Slide 6: Rewards

**Headline**: Rewards that actually mean something

Design decisions:
- **Brand icons, not letter initials** — Apollo (heart), EaseMyTrip (plane), BigBasket (cart). Each tile communicates value at a glance
- **"New" and "Expiring" badges** — Creates urgency and discovery without aggressive push notifications
- **Tier progress (Silver → Gold)** — Incentivizes continued salary account usage. Employer channel makes this sustainable — rewards are corporate wellness benefits, not VC-subsidized cashback
- **Featured reward with gold gradient** — Airport lounge access is aspirational. The gold treatment elevates it above the grid

Tradeoff: CRED uses gamification (scratch cards, spin wheels) for reward discovery. I chose a clean grid because employer-funded benefits are inherently valuable — they don't need gamification to feel worth it.

Screen: [Rewards screenshot — right side]

---

## Slide 7: Design Language

**Headline**: Every color means something

| Element | Value | Why |
|---------|-------|-----|
| Background | #0A0F0D | Deep forest-black. Premium positioning. Reduces eye strain for daily use |
| Emerald | #10B981 | Growth, money, nature. Primary accent for all active states |
| Gold | #F59E0B | Reserved ONLY for rewards. Maintains semantic meaning |
| Glass cards | rgba(255,255,255,0.08) + blur(16px) | Transparency = financial transparency. See through layers, literally |
| Inter font | 400–700 weights | Clean, modern, highly legible at small sizes |

> "Dark glassmorphism isn't aesthetic — it's strategic positioning in a market where every fintech looks the same (white background, blue accents, flat cards)."

Visual: Color swatch strip + glass card example + typography scale

---

## Slide 8: Beyond These 3 Screens

**Headline**: Product thinking, not just 3 screens

- **Onboarding** — Employer-first (company code → verify → KYC). Not consumer sign-up — your employer vouches for the platform
- **UPI** — Center-elevated nav button. Standard flows, but every transaction auto-categorizes for spending insights
- **Salary Insights** — The killer differentiator. Salary structure breakdown, tax optimization, "what if" simulators. Only possible because salary data is native
- **Growth loop** — Employee sees AI insight → screenshots → shares with colleagues → colleagues ask HR → HR onboards more employees

> "I designed 3 screens, but I thought about the full product. These screens establish a design language that scales."

---

## Slide 9: Process & Tools

**Headline**: Designed in code, delivered in Figma

Workflow:
```
React + TypeScript + Tailwind CSS v4 + Framer Motion
        ↓
    Interactive prototypes with real animations
        ↓
    Figma MCP Code-to-Canvas pipeline
        ↓
    Editable Figma layers (not screenshots)
```

- **Interactive prototypes** — 3D card tilt, decrypt reveal, spring-physics balance counter, staggered grid animations — all built in code, all captured to Figma
- **Iterative workflow** — Change code → re-capture → Figma updates. Iteration cycles in minutes, not hours
- **Production-ready** — Same React components could ship as a React Native app with minimal changes

Tech: React 19 · TypeScript · Tailwind v4 · Framer Motion 12 · Vite 7 · Figma MCP

GitHub: [repo link]

> "This isn't a static mockup — it's a working prototype that translates directly to production."
