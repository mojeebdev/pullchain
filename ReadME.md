# PullChain

> Pull blocks. Master crypto. Mint proof.

PullChain is a gamified crypto and Web3 education platform built on Base. Players pull blocks from a Jenga-style tower, learn crypto concepts through topic cards, pass quizzes, and mint soulbound NFT certificates on Base Mainnet as proof of knowledge.

---

## What It Is

PullChain turns crypto education into a game. Each block in the tower represents a topic — pull it, read the definition, pass the quiz, and keep the tower standing. Fail too many and the tower collapses. Clear enough blocks and you unlock a soulbound ERC-721 certificate minted on Base.

Three learning tiers:
- **Easy** — Crypto basics: wallets, gas, NFTs, market terms (500 topics)
- **Medium** — DeFi internals: AMMs, liquidations, MEV, oracles (500 topics)
- **Hard** — ZK proofs, EVM internals, consensus research (500 topics)
- **Elite** — Slang Jenga: crypto culture, CT vocabulary, degen lexicon (150 topics, unlocked by Easy cert)

---

## Core Mechanics

- 18 randomly selected blocks per game from a 500+ topic pool
- Each block pull = topic card → 4-question quiz
- Stability bar decreases on wrong answers; dangerous blocks (last in a row) deal bonus damage
- 3 lives — miss all 4 questions on a block and lose a life
- **Easy**: clear 10 blocks to unlock cert
- **Medium**: clear 14 blocks
- **Hard**: clear 16 blocks
- **Elite**: clear all 18 slang blocks (no cert, leaderboard only)
- Certificates are soulbound ERC-721 tokens — one per difficulty per wallet, non-transferable

---

## Tech Stack

### Frontend
- **Next.js 15** (App Router, Turbopack)
- **TypeScript**
- **Framer Motion** — game animations, overlays, result screens
- **Tailwind CSS** (minimal utility usage)

### Auth & Wallets
- **Privy** (`@privy-io/react-auth`) — email + embedded wallet + external wallet login
- **Privy Server Auth** (`@privy-io/server-auth`) — JWT verification on API routes via JOSE JWKS
- **Wagmi** + **Viem** — on-chain interactions, contract reads/writes, chain switching

### Blockchain
- **Base Mainnet** — all on-chain activity
- **Soulbound ERC-721** — custom `PullChainCert.sol` contract
  - `mint(uint8 difficultyLevel, uint256 score)` — one per difficulty per address
  - `hasCertificate(address, uint8)` — gate check
  - `tokenIdOf(address, uint8)` — token lookup
- **Contract Address**: `NEXT_PUBLIC_CONTRACT_ADDRESS`
- **Coinbase Smart Wallet** support via Privy embedded wallets

### Database
- **Supabase** (PostgreSQL)
- **Prisma 7** (ORM, `prisma.config.ts` with `defineConfig`)

### Schema Models
- `User` — privy_id, wallet, username, avatar_seed
- `Session` — per-game state: lives, stability, score, words_seen, status
- `QuizAttempt` — per-block quiz result: topic_id, answers, score, passed, time_taken
- `Progress` — per-topic learning record: status (locked/unlocked/learned/passed), quiz_score, attempts
- `Certificate` — issued cert: difficulty, score, words_learned, tx_hash, nft_token_id, minted_at
- `LeaderboardEntry` — score + time_taken per difficulty + mode (learning/elite)

### API Routes
| Route | Method | Purpose |
|---|---|---|
| `/api/auth/sync` | POST | Create or sync user on login |
| `/api/session` | POST | Create or resume active session |
| `/api/session/[id]` | PATCH | Update session state after each block |
| `/api/session/[id]/attempt` | POST | Save quiz attempt + upsert progress |
| `/api/session/active` | GET | Fetch active session for resume banner |
| `/api/certificate/mint` | GET | Fetch user certificates |
| `/api/certificate/mint` | POST | Create cert record + mark minted on-chain |
| `/api/leaderboard` | GET | Fetch leaderboard by difficulty + mode |
| `/api/leaderboard` | POST | Save score after game completion |
| `/api/progress` | GET | Fetch recent progress for dashboard |

### Word System
- `/lib/words/easy.ts` — 500+ easy crypto terms
- `/lib/words/medium.ts` — 500+ DeFi/protocol terms
- `/lib/words/hard.ts` — 500+ advanced/research terms
- `/lib/words/slang.ts` — 150 crypto slang/CT culture terms
- `/lib/words/types.ts` — `Word` and `SlangWord` interfaces
- `/lib/quiz/generator.ts` — 4-question MCQ builder per word

### Quiz Generation
Each block generates 4 questions automatically:
1. Definition match
2. Category identification
3. Use case scenario
4. Trench example — spot the term in context

Distractors are pre-authored per word (3 per word) ensuring high-quality wrong answers.

---

## Pages

| Route | Description |
|---|---|
| `/` | Landing page |
| `/login` | Privy auth (email + wallet) |
| `/dashboard` | User stats, progress, resume banner, wallet pill |
| `/learn` | Difficulty selector |
| `/learn/[difficulty]` | Game page — tower, quiz, result |
| `/elite` | Elite Slang Jenga (Easy cert required) |
| `/certificate` | View certificates, Elite Mode gate |
| `/certificate/mint` | Mint soulbound NFT on Base |
| `/leaderboard` | Global rankings by difficulty + mode |
| `/about` | About page |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |

---

## Environment Variables

```env
# Privy
NEXT_PUBLIC_PRIVY_APP_ID=
PRIVY_APP_SECRET=

# Database
DATABASE_URL=

# Blockchain
NEXT_PUBLIC_CONTRACT_ADDRESS=
NEXT_PUBLIC_BASE_RPC=https://mainnet.base.org
```

---

## Local Development

```bash
# Install dependencies
pnpm install

# Push database schema
DATABASE_URL="your_connection_string" npx prisma db push

# Generate Prisma client
npx prisma generate

# Run dev server
pnpm dev
```

---

## Deployment

Deployed on **Vercel**.

- Set all environment variables in Vercel project settings
- `prisma generate` runs automatically via `package.json` build script:
```json
  "build": "prisma generate && next build"
```

---

## Smart Contract

**PullChainCert.sol** — Soulbound ERC-721 on Base Mainnet

Key properties:
- One certificate per wallet per difficulty (easy/medium/hard)
- Non-transferable — transfers revert on-chain
- Stores difficulty level and quiz score in token metadata
- `hasCertificate` used as gate for Elite Mode access

---

## Builder

Built by **Mojeeb** ([@mojeebeth](https://x.com/mojeebeth)) — Senior Vibe Coder, founder of [BlindspotLab](https://blindspotlab.xyz).

Prompt engineering is a core stack component — all AI-powered quiz generation, distractor quality, and topic card copy is the result of deliberately engineered prompts, not generic LLM output.

---

## Links

- Live: [pullchain.fun](https://pullchain.fun)
- X: [@PullChainFun](https://x.com/PullChainFun)
- Builder: [@mojeebeth](https://x.com/mojeebeth)
- Contract: [Basescan]https://basescan.org/address/0x5b9e85bbee0ba7abc3f69833bf97ea8799e0e3b3