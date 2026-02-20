# Product Requirements Document: OneBanc App Redesign

**Date**: 2026-02-20

---

## Executive Summary

OneBanc is a B2B2C AI-powered payroll banking platform targeting India's 119M white-collar salaried professionals. Unlike consumer fintech apps (CRED, GPay, PhonePe), OneBanc enters through the employer channel — digital salary accounts with AI-driven salary optimization, skim-proof Visa cards, and employer-funded benefits.

This redesign covers 3 core screens — Home Dashboard, Card Management, and Rewards — built as a dark luxury glassmorphism experience that communicates financial confidence over transactional anxiety. Every design decision is rooted in OneBanc's unique B2B2C positioning: salary data is native (not scraped), rewards are employer-funded (not platform-subsidized), and the card's skim-proof technology is its physical USP.

The redesign also establishes the design language, interaction patterns, and component library for the broader product ecosystem documented in this PRD.

---

## Problem Statement

**Current Situation**: India's fintech landscape is saturated with consumer-direct payment apps (GPay, PhonePe, Paytm) and credit-focused platforms (CRED). Salaried professionals use 3-5 separate apps for payments, card management, rewards, and salary tracking — none integrated, none optimized for their salary structure.

**Proposed Solution**: A unified salary banking app that combines daily banking (UPI, cards), financial intelligence (salary optimization, spending insights), and employer-funded benefits into a single experience — distributed through the employer channel for zero-cost user acquisition.

**Business Impact**:
- **Retention**: Insight-first dashboard (balance + AI tips + salary countdown) creates daily check-in habit
- **Engagement**: Interactive card management (3D tilt, decrypt reveal) transforms a static screen into an experience
- **Differentiation**: Dark glassmorphism design language positions OneBanc as premium in a market of generic white-background apps

---

## User Personas

### Primary: Salaried Professional
- **Role**: Mid-level professional, 4-15 LPA CTC, 25-38 years old
- **Goals**: Maximize in-hand salary, track spending, manage cards securely, earn meaningful rewards
- **Pain Points**: Salary structure is opaque (doesn't know HRA vs basic split), uses 4+ apps for banking, card details are insecure (printed on card), generic cashback rewards feel worthless
- **Technical Level**: Intermediate — comfortable with UPI, uses 2-3 fintech apps daily
- **Context**: Employer has partnered with OneBanc for salary accounts. Onboarded via HR, not app store.

### Secondary: HR Manager / Admin
- **Role**: HR lead at a mid-size company (200-2000 employees)
- **Goals**: Streamline salary disbursement, provide employee financial wellness benefits, reduce payroll complexity
- **Note**: Not a primary app user, but influences onboarding decisions.

---

## User Stories & Acceptance Criteria

### Story 1: Financial Confidence at a Glance (Home Dashboard)

**As a** salaried professional
**I want to** see my balance, salary countdown, and personalized financial tips immediately on opening the app
**So that** I feel in control of my finances without navigating multiple screens

**Acceptance Criteria:**
- [ ] Balance animates from 0 to actual value on load (spring physics, ~1s)
- [ ] Salary countdown ring shows days until next salary credit with visual fill progress
- [ ] AI insight card slides in with contextual tip (e.g., HRA restructure savings)
- [ ] Quick actions (Send, Scan, Bills, Card) are reachable within thumb zone
- [ ] Spending bars animate on load showing category breakdown with amounts
- [ ] Recent transactions show merchant name, category, amount, and time
- [ ] Greeting is time-aware (Good morning / afternoon / evening)

### Story 2: Secure Card Management with Visual Delight (Card Management)

**As a** OneBanc cardholder
**I want to** view, reveal, and control my skim-proof card with satisfying interactions
**So that** I feel the card's security is real and I'm in control

**Acceptance Criteria:**
- [ ] Card renders with 3D perspective tilt responding to mouse/touch movement (max 15deg)
- [ ] "Reveal Details" triggers a decrypt animation (random characters cycling for ~800ms before resolving)
- [ ] Revealed details auto-hide after 5 seconds for security
- [ ] Card number, expiry, and CVV are only shown during reveal state
- [ ] Freeze toggle applies a frosted glass overlay with visual ice effect
- [ ] Limits and International toggles have active states with distinct visual feedback
- [ ] Spending donut chart shows category breakdown with animated segments
- [ ] VISA logo is visible on the card face (bottom-right when details hidden)

### Story 3: Meaningful Employer-Funded Rewards (Rewards)

**As a** OneBanc user
**I want to** browse, filter, and redeem rewards that are funded by my employer's partnerships
**So that** I get real value (not worthless cashback) from my salary banking relationship

**Acceptance Criteria:**
- [ ] Points balance animates from 0 to actual value on load
- [ ] Tier progress bar shows current tier (Silver) and points needed for next tier (Gold)
- [ ] Tab bar filters rewards by category with animated underline transition
- [ ] Reward tiles show brand icon, title, brand name, and points cost
- [ ] Featured reward card has gold gradient border and prominent "Redeem Now" CTA
- [ ] Monthly points earned are displayed with trend indicator
- [ ] Staggered entrance animation for reward grid tiles

### Story 4: Multi-Card Management (Edge Case)

**As a** user with multiple linked cards
**I want to** switch between cards and add new ones
**So that** I can manage all my cards from one place

**Acceptance Criteria:**
- [ ] Horizontal swipe carousel for multiple cards with dot indicator
- [ ] Card selector bar at bottom with mini card icons
- [ ] "Add Card" CTA visible below card controls
- [ ] Each card maintains independent freeze/limits/international states
- [ ] Spending breakdown updates per-card when switching

### Story 5: Card State Management (Edge Case)

**As a** user who needs to freeze/limit my card
**I want to** see the card's current state clearly and toggle controls easily
**So that** I have immediate visual feedback on my card's security status

**Acceptance Criteria:**
- [ ] Frozen state: frosted glass overlay + snowflake icon on card
- [ ] Limits active: shield badge indicator
- [ ] International enabled: globe indicator
- [ ] State changes animate smoothly (300ms transition)
- [ ] Frozen card blocks "Reveal Details" with explanatory message

---

## Functional Requirements

### Core Features (3 Designed Screens)

**Feature 1: Home Dashboard**
- **Description**: Insight-first dashboard showing balance, salary countdown, AI tips, quick actions, spending breakdown, and recent transactions
- **User flow**: Open app → animated balance + salary ring → scan AI insight → use quick actions or scroll to spending/transactions
- **Interactions**: Balance counter (spring animation), AI insight slide-in (delay 0.3s), spending bar fill animation (0.8s ease-out)
- **Edge cases**:
  - No salary data linked → show "Link your salary account" CTA instead of balance card
  - No transactions yet → "Your spending activity will appear here" with soft illustration
  - AI insight dismissed → new insight surfaces within 24 hours
- **Error handling**: Balance fetch fails → show last cached balance with "Last updated: [time]" label

**Feature 2: Card Management**
- **Description**: Interactive 3D card with decrypt reveal, security controls, spending donut chart, and transaction history
- **User flow**: View card (tilt to interact) → tap "Reveal Details" (decrypt animation) → toggle controls (freeze/limits/intl) → scroll to spending + transactions
- **Interactions**: 3D tilt (touch/mouse, max 15deg), decrypt reveal (8 cycles at 100ms = 800ms), glow pulse on reveal (600ms), freeze overlay transition (300ms)
- **Edge cases**:
  - No card linked → "Your OneBanc card is being prepared" with delivery timeline
  - Card frozen → reveal button disabled with "Unfreeze to reveal" tooltip
  - Card reported lost → "Replacement on the way" state with tracking
- **Error handling**: Card data fetch fails → show card skeleton with retry button

**Feature 3: Rewards**
- **Description**: Points balance with tier progress, filterable reward catalog, staggered grid layout, featured reward highlight
- **User flow**: See points + tier progress → browse/filter rewards → tap reward for details → tap "Redeem Now" on featured or individual reward
- **Interactions**: Points counter animation (1s), particle float on hero (infinite loop), tab underline layoutId transition, stagger grid entrance (0.08s per tile)
- **Edge cases**:
  - No rewards available → "Your employer is setting up rewards" with check-back message
  - Insufficient points → "Redeem Now" button shows "Need X more pts" in disabled state
  - Reward expired → grayed tile with "Expired" badge, auto-removed after 7 days
- **Error handling**: Rewards fetch fails → cached rewards shown with "Pull to refresh" prompt

### Shared Components

**Bottom Navigation**
- 5 tabs: HOME, CARDS, UPI (center elevated), REWARDS, MORE
- Center UPI button: 56px circle, emerald background, elevated with glow shadow
- Active state: emerald icon + text color
- Inactive: #8B8FA3

**Glass Card Component**
- Background: rgba(255,255,255,0.08), backdrop-blur: 16px, border: 1px solid rgba(255,255,255,0.12)
- Border-radius: 16px, padding: 20px
- Variants: default, emerald-glow, gold-glow

### Out of Scope (This Release)
- UPI payments flow (center button is placeholder)
- MORE tab content
- Push notifications implementation
- Biometric authentication
- Light mode / theme switching
- Onboarding flow
- Admin / HR dashboard

---

## Design Decision Rationale

### Screen-Level "Why"

#### Home Dashboard: Insight-First, Not Transaction-First

**Question**: "Why lead with balance and AI tips instead of recent transactions?"

**Answer**: CRED's home screen leads with "you owe money, pay now" — creating transactional anxiety. GPay leads with "scan and pay" — reducing itself to a utility. OneBanc leads with "you're growing" — balance (what you have), salary countdown (what's coming), and AI insight (how to have more). This transforms a banking app from an obligation into a confidence tool. The insight card ("Restructure HRA to save Rs 4,200/mo") is also the viral growth loop — it's designed to be screenshot-worthy, prompting colleagues to ask HR about OneBanc.

**Evidence**: Behavioral finance research shows loss aversion is 2x stronger than gain motivation. By framing the home screen around growth ("+Rs 2,400 today", salary countdown) rather than obligations (bills due, amounts owed), we reduce the psychological friction of opening the app daily.

#### Card Management: Control, Not Debt

**Question**: "Why the decrypt reveal and 3D tilt? Isn't that over-designed?"

**Answer**: OneBanc's physical card is skim-proof — no magnetic strip, no printed card number or CVV. This is a genuine security innovation, but invisible in a standard card UI. The decrypt reveal (random characters cycling before resolving to real details) makes the security tangible in the digital experience. The 3D tilt isn't decorative — it creates a connection between the physical card you hold and the digital representation. The controls (Freeze, Limits, International) are front-and-center because this screen is about control, not debt. CRED's card screen shows "how much you owe." OneBanc's shows "you're in control."

**Evidence**: Apple Card's minimalist physical design + rich digital controls set the precedent. OneBanc takes this further by making the security story interactive.

#### Rewards: Employer-Funded, Not Generic Cashback

**Question**: "How are these rewards different from CRED's?"

**Answer**: CRED rewards are funded by CRED (from their $1B+ in venture capital) — generic cashback, gamified spins, merchant discounts that feel worthless (Rs 5 off a Rs 500 order). OneBanc rewards are employer-funded through corporate partnerships (Apollo Hospitals, EaseMyTrip, BigBasket) — real benefits tied to the salary banking relationship. Free health checkups, flight discounts, grocery credits. These have tangible value because they come through the employer channel, not a platform trying to subsidize user acquisition. The tier system (Silver → Gold) also incentivizes salary account usage over time.

### Product-Level "Why"

#### "Why dark glassmorphism?"

Premium positioning in a market of white-background payment apps. Dark mode reduces eye strain for the frequent checking behavior we want to encourage. Glassmorphism communicates transparency — you literally see through layers, metaphorically reflecting financial transparency. Color is semantic: emerald (#10B981) = growth, money, nature; gold (#F59E0B) = rewards, achievement, premium — reserved exclusively for rewards screens to maintain meaning.

#### "Why not just clone CRED?"

Different target (119M salaried professionals vs CRED's ~15M 750+ CIBIL users), different value proposition (salary optimization vs bill payment), different distribution (employer channel vs consumer download). The design reflects this: we lead with balance and salary insights (salary context), not statements and dues (credit context). CRED's design language optimizes for "pay what you owe" — OneBanc's optimizes for "grow what you have."

#### "How does B2B2C affect the design?"

Four ways: (1) Onboarding is employer-verified, not self-serve — simpler KYC, higher trust, no "verify your identity" friction. (2) Rewards are employer-funded, not platform-subsidized — more sustainable, more exclusive, more valuable. (3) Salary data is native, not scraped — AI insights are based on actual salary structure, not estimated from transaction patterns. (4) The app doesn't need to acquire users via marketing — it needs to RETAIN them via daily value after employer onboarding. This is why the home dashboard prioritizes daily utility (balance, spending, insights) over promotional content.

#### "What's the competitive moat in the design?"

Three features that only work in a salary banking context: (1) The salary countdown ring on the home screen — requires knowing the user's pay cycle, which only an employer-integrated platform has. (2) The decrypt card reveal — makes OneBanc's skim-proof card technology visceral in digital form. (3) Employer-branded rewards — Apollo, EaseMyTrip, BigBasket partnerships are corporate wellness benefits, not generic merchant discounts. A GPay or CRED cannot copy these because they don't have salary structure data or employer relationships.

#### "Growth loops?"

Employee uses app → sees salary optimization insight ("Restructure HRA to save Rs 4,200/mo") → screenshots and shares with colleagues → colleagues ask HR "how do I get this?" → HR onboards more employees → network effect within companies. The AI insight card is literally the viral loop trigger — designed to be specific enough to be credible and dramatic enough to be shareable.

### Screens NOT Designed: Talking Points

#### Onboarding
Employer-first flow: company code from HR → verify salary account → simplified KYC (employer pre-verified identity reduces friction) → card delivery tracking with real-time status. Key differentiator: this is NOT a consumer sign-up. You don't download the app from the store and create an account — your employer onboards you. This fundamentally changes the trust equation and eliminates user acquisition cost.

#### UPI / Payments
Center-elevated UPI button in bottom nav. Standard UPI flows: scan QR, send to contact, pay bills. We don't reinvent UPI — it's a commodity. The differentiator: every UPI transaction is auto-categorized for the spending insights on the home dashboard.

#### Salary Insights (AI) — The Killer Screen
This is the screen that justifies OneBanc's entire existence. Shows: current salary structure breakdown (basic pay, HRA, special allowance, PF contribution), tax optimization suggestions, "what if" simulators, and historical salary trend. This screen is why the B2B2C model matters — no consumer fintech has access to this data.

#### Transaction Detail
Tap any transaction row → bottom sheet with: merchant info, amount + date, map location, similar past transactions, and a "Flag this" option. Rich context transforms a boring receipt into a financial awareness moment.

#### Error / Offline States
Graceful degradation: cached balance with "last updated" timestamp, offline indicator bar, all navigation works with cached data, retry CTAs on failed sections. No blank screens ever.

---

## Appendix

### Glossary
- **B2B2C**: Business-to-Business-to-Consumer — OneBanc sells to employers (B2B) who provide it to employees (B2C)
- **Skim-proof card**: Physical Visa card with no magnetic strip and no printed card number/CVV — card details only accessible digitally
- **HRA**: House Rent Allowance — a salary component that can be restructured for tax optimization
- **CTC**: Cost to Company — total annual compensation package
- **Glassmorphism**: UI design trend using frosted glass effects (background blur + transparency + subtle borders)
- **Decrypt reveal**: Custom animation where card details cycle through random characters before resolving to real values

### Design Tokens
| Token | Value | Usage |
|-------|-------|-------|
| bg | #0A0F0D | Page background |
| surface | #141F1A | Card/elevated surface |
| glass | rgba(255,255,255,0.08) | Frosted glass fill |
| accent | #10B981 | Primary — buttons, active states, icons |
| gold | #F59E0B | Rewards only — achievements, tier progress |
| text-primary | #F0F0F0 | Primary text |
| text-secondary | #8B8FA3 | Secondary/label text |
| success | #34D399 | Positive amounts, earned |
| error | #EF4444 | Alerts, overdue |
