# PullChain — Project Context for Claude

**Product Name:** PullChain  
**Domain:** pullchain.fun  
**X:** @PullChainFun  
**Builder:** Mojeeb Titilayo (@mojeebeth) — BlindspotLab — Lagos, Nigeria

## Vision
PullChain is a **premium gamified Web3 education platform** on Base.  
Core mechanic: **Jenga-style tower** — pull blocks to learn crypto/Web3 terms.  
Pass quiz → solidify block (tower grows stronger).  
Fail → tower becomes unstable. Collapse = game over.

The goal is to make learning crypto **addictive, memorable, and actually useful**.

---

### Core Game Loop (Very Important)

1. Choose Difficulty (Easy → Medium → Hard)
2. Jenga Tower loads
3. Player pulls a block → Topic Card appears (short, rich content)
4. Read (timer) → Take Quiz (5 MCQs)
5. Pass (≥80%) → Block is "solidified" and placed on top (tower grows)
6. Fail → Block removed, stability drops, lose life
7. Complete all blocks in a difficulty → Mint NFT Certificate on Base
8. Unlock Elite Slang Mode + Leaderboard

---

### Design System (Strict)

- **Colors:**
  - Primary Purple: `#7C3AED`
  - Accent Yellow: `#FACC15`
  - Background: `#050508` (void black)
  - Text: White + soft grays

- **Fonts:**
  - Display: **Clash Display** or **Space Grotesk**
  - Body: **Inter**
  - Mono: **Space Mono**

- **Style:** Minimal, premium, sharp, dark, modern Web3.  
  No heavy borders, clean spacing, subtle glows on yellow/purple.

---

### Tech Stack (Current + Future)

- **Framework:** Next.js 15 (App Router) + TypeScript (strict)
- **Styling:** Tailwind CSS + custom `countdown.css`
- **Animations:** Framer Motion
- **Auth:** Privy (wallet + email)
- **Database:** Supabase + Prisma
- **Web3:** Wagmi v2 + Viem (Base chain)
- **Smart Contracts:** Solidity (ERC-721 certificates on Base)
- **Deployment:** Vercel

---

### Folder Structure (Target)
pullchain-timeline/
├── app/
│   ├── countdown/          # Current live timeline page
│   ├── learn/
│   │   ├── page.tsx
│   │   └── [difficulty]/
│   ├── quiz/
│   ├── certificate/
│   ├── leaderboard/
│   └── layout.tsx
├── components/
│   ├── game/               # JengaTower, JengaBlock, TopicCard, QuizPanel etc.
│   ├── ui/
│   └── certificate/
├── lib/
│   ├── words/              # easy.ts, medium.ts, hard.ts
│   ├── quiz/
│   └── web3.ts
├── contracts/              # Solidity
├── prisma/                 # Schema
├── public/
└── CLAUDE.md               # This file