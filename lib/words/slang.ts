export type SlangVibe = 'bullish' | 'bearish' | 'neutral' | 'chaotic';
export interface SlangWord {
  id: string;
  slang: string;
  origin: string;
  definition: string;
  example: string;
  vibe: SlangVibe;
  difficulty: 'elite';
  distractors: [string, string, string];
}
export const slangWords: SlangWord[] = [
  {
    id: "slang-001",
    slang: "LFG",
    origin: "Emerged on Crypto Twitter and 4chan during bull runs as shorthand for 'Let's Fucking Go'.",
    definition: "An expression of maximum hype and collective excitement before a launch or big move. It signals that the speaker is all-in and expects the community to match the energy.",
    example: "SOL ecosystem just unlocked 50 new memes LFG we are so back frens",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["A new Layer 1 blockchain protocol", "Liquidity farming governance token", "Low fee gas optimization tool"]
  },
  {
    id: "slang-002",
    slang: "WAGMI",
    origin: "Originated in 4chan /fit/ bodybuilding circles via Zyzz and migrated to Crypto Twitter in 2020-2021 NFT boom.",
    definition: "We Are Gonna Make It - a rallying cry of optimism for the community. Used to affirm that persistent degens will eventually win big.",
    example: "Bear market crushed portfolios but we kept building WAGMI kings",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["A specific yield farming strategy", "Wallet address generation mnemonic", "Warning against getting rugged"]
  },
  {
    id: "slang-003",
    slang: "NGMI",
    origin: "From 4chan /fit/ fitness community mocking lack of discipline before entering crypto via /biz/ boards around 2019.",
    definition: "Not Gonna Make It - calling out poor decisions or weak hands. Carries schadenfreude for those who sell early or chase tops.",
    example: "Sold his BTC at 30k to buy a lambo NGMI behavior right there",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Next generation memecoin index", "Non-governance multi-sig implementation", "New gas mitigation initiative"]
  },
  {
    id: "slang-004",
    slang: "GM",
    origin: "Short for Good Morning, popularized in Crypto Twitter as a daily ritual greeting among anons starting in 2020.",
    definition: "Good Morning - a wholesome community greeting. Builds camaraderie and starts the day with positive vibes regardless of chart.",
    example: "GM frens hope you all survived the wick last night what's the alpha today",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Governance module for DAOs", "Gas multiplier in transactions", "Global market index tracker"]
  },
  {
    id: "slang-005",
    slang: "GN",
    origin: "Short for Good Night, the counterpart to GM used by Crypto Twitter degens signing off after late night farming.",
    definition: "Good Night - a farewell to close the day in the community. Often posted with memes or charts before logging off.",
    example: "GN anons another day of grinding points done see you at the next dip",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Governance node validator", "Greyscale network token", "Global nonce generator"]
  },
  {
    id: "slang-006",
    slang: "ser",
    origin: "Deliberate misspelling of 'sir' that became standard respectful address on Crypto Twitter and Discord.",
    definition: "Respectful way to address another anon or dev. Carries ironic formality in degen spaces.",
    example: "Ser when is the token launch my bags are ready",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Secure encrypted relay", "Smart execution router", "Series A funding round slang"]
  },
  {
    id: "slang-007",
    slang: "fren",
    origin: "Cute misspelling of 'friend' popularized in memecoin and NFT communities for camaraderie.",
    definition: "Term of endearment for fellow community members. Builds tribal loyalty and positivity.",
    example: "Shoutout to all the frens who held through the flush we eating soon",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Front running execution node", "Free mint eligibility check", "Frenzy trading bot"]
  },
  {
    id: "slang-008",
    slang: "anon",
    origin: "From anonymous posters on 4chan and early Bitcoin forums, adopted widely in pseudonymous crypto culture.",
    definition: "Refers to an unidentified community member. Celebrates privacy and merit over identity.",
    example: "Huge respect to the anon dev who shipped the new bridge overnight",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Anonymous network protocol", "Airdrop notification system", "Alpha notifier bot"]
  },
  {
    id: "slang-009",
    slang: "CT",
    origin: "Abbreviation for Crypto Twitter, the primary battleground for alpha, memes, and drama since 2017.",
    definition: "Crypto Twitter - the ecosystem of traders, builders, and degens on X. Where narratives are born and die.",
    example: "CT never sleeps always cooking new meta at 3am",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Chain transfer protocol", "Community treasury", "Consensus terminal"]
  },
  {
    id: "slang-010",
    slang: "degen",
    origin: "Short for degenerate gambler, popularized in DeFi summer 2020 for high-risk high-reward players.",
    definition: "Someone who takes massive risks with little research for thrill and potential 1000x. Self-deprecating badge of honor.",
    example: "Only a true degen would ape this 3am stealth launch but it paid off",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Delegated governance node", "Deep equity generator", "Degen yield optimizer"]
  },
  {
    id: "slang-011",
    slang: "probably nothing",
    origin: "Ironic understatement popularized on Crypto Twitter in 2021 when big news drops disguised as casual observations.",
    definition: "Sarcastic way to flag something potentially massive. Signals insiders know it's huge but play it cool.",
    example: "Vitalik just liked my tweet about the new L2 probably nothing",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Slang for a project with anonymous team", "Phrase used to dismiss obvious FUD", "Term for protocols with no roadmap"]
  },
  {
    id: "slang-012",
    slang: "few",
    origin: "Short for 'few understand' from Crypto Twitter signaling deep insight into a play or cycle theory.",
    definition: "Implies only a small group gets the real alpha or macro picture. Creates exclusivity.",
    example: "This cycle rotation into RWA few understand",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Fee waiver program", "Future ecosystem wallet", "Fractional ownership unit"]
  },
  {
    id: "slang-013",
    slang: "iykyk",
    origin: "If You Know You Know - meme culture shorthand adopted by crypto for insider knowledge.",
    definition: "Signals that true degens understand the reference without explanation. Builds in-group status.",
    example: "Base summer vibes iykyk",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Initial yield key yield", "In your know your keys", "Integrated yield keeper"]
  },
  {
    id: "slang-014",
    slang: "we're so early",
    origin: "Popularized during the 2020-2021 bull run on Crypto Twitter to express that the real adoption phase is still ahead.",
    definition: "Expression of optimism that current prices and adoption are still in the very beginning stages. Used to justify holding through volatility.",
    example: "Only 2% of global population owns crypto we're so early",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Early stage investment round slang", "Warning about premature selling", "Term for pre-TGE projects"]
  },
  {
    id: "slang-015",
    slang: "based",
    origin: "From 4chan meaning 'unapologetically yourself' or redpilled, adopted by crypto for genuine or Chad-like actions.",
    definition: "Compliment for something authentic, maximalist, or based in truth. Opposite of cringe.",
    example: "Dev just burned the liquidity based af",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Base chain token abbreviation", "Building and scaling development", "Backward compatible execution"]
  },
  {
    id: "slang-016",
    slang: "cope",
    origin: "From internet culture meaning to rationalize failure, heavily used in crypto bear markets.",
    definition: "To make excuses for losses or bad decisions. Often used to mock someone in denial.",
    example: "Still holding that 2021 top cope harder",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Community optimism preservation effect", "Copy on-chain position", "Coordinated order placement engine"]
  },
  {
    id: "slang-017",
    slang: "seethe",
    origin: "Paired with cope from meme culture, meaning to rage quietly while losing.",
    definition: "To be visibly angry and bitter about market moves or others' success. Used mockingly.",
    example: "Bears seethe every time we pump",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Secure Ethereum execution environment", "Self executing trade hook", "Sentiment engine"]
  },
  {
    id: "slang-018",
    slang: "touch grass",
    origin: "Internet slang telling someone to go outside, adopted in crypto to call out terminally online degens.",
    definition: "Suggestion to log off and get real-world perspective. Implies someone is too deep in the matrix.",
    example: "Arguing about 0.01% APY differences touch grass",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Grassroots community campaign", "Touchscreen governance app", "Token unlock grace period"]
  },
  {
    id: "slang-019",
    slang: "have fun staying poor",
    origin: "Mocking nocoiners who dismiss Bitcoin, popularized by Bitcoin maxis around 2017-2021.",
    definition: "Taunt directed at people who refuse to buy crypto. Implies they will miss generational wealth.",
    example: "Still renting in 2025 have fun staying poor",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["HFSP token ticker joke", "High frequency smart pool", "Hedge fund staking pool"]
  },
  {
    id: "slang-020",
    slang: "ded",
    origin: "Deliberate misspelling of 'dead' used in crypto for dead projects or charts.",
    definition: "Something completely finished or worthless. Often used for tokens after rug or death spiral.",
    example: "That project after the team quit is ded",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Decentralized exchange daemon", "Data encryption device", "Degen education DAO"]
  },
  {
    id: "slang-021",
    slang: "this is fine",
    origin: "From the KC Green comic 'On Fire' dog meme, massively used in crypto during crashes.",
    definition: "Ironic way to say everything is collapsing but you're calm. Black humor during dumps.",
    example: "Portfolio down 70% this week this is fine",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Protocol insurance fund name", "Fine tuning governance", "Transaction finality checker"]
  },
  {
    id: "slang-022",
    slang: "it's over",
    origin: "Classic bear market capitulation phrase on Crypto Twitter during major drawdowns.",
    definition: "Declaration that the bull run or project has ended. Signals despair or top signal.",
    example: "BTC broke weekly support it's over",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Over-the-counter settlement", "It's On-chain Verification", "Initial offering reversal"]
  },
  {
    id: "slang-023",
    slang: "we're so back",
    origin: "Counterpart to 'it's over', popularized during recovery rallies in 2023-2025 cycles.",
    definition: "Expression of renewed hope after a dip. Signals the comeback narrative.",
    example: "ETH ETFs inflows hitting records we're so back",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Wallet backup recovery phrase", "We're Scaling Blockchain", "Weak hands selling slang"]
  },
  {
    id: "slang-024",
    slang: "down bad",
    origin: "From TikTok/Twitter culture meaning in a bad romantic/financial situation, adopted by crypto.",
    definition: "Being heavily down on investments or emotionally wrecked by the market.",
    example: "Ape'd the top and now down bad af",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Downward breakout detection", "Decentralized borrowing aggregator", "DAO budget allocation"]
  },
  {
    id: "slang-025",
    slang: "no cap",
    origin: "From African American Vernacular English via TikTok, meaning 'no lie', spread to crypto.",
    definition: "Emphasizing that something is completely true. Used for strong statements.",
    example: "This airdrop is the biggest of the cycle no cap",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Non-custodial asset pool", "Network capacity", "No collateral position"]
  },
  {
    id: "slang-026",
    slang: "lowkey",
    origin: "From internet slang meaning subtly or secretly, widely used in crypto for understated alpha.",
    definition: "Something quietly impressive or under the radar. Opposite of highkey.",
    example: "This new L2 is lowkey going to eat Solana's lunch",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Low liquidity key pair", "Locked yield keeper", "Layer one key upgrade"]
  },
  {
    id: "slang-027",
    slang: "highkey",
    origin: "Counterpart to lowkey, meaning obviously or intensely.",
    definition: "Emphasizing that something is very true or blatantly apparent.",
    example: "Highkey this is the top signal",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["High yield key farm", "Hyperkinetic trading", "High conviction key alpha"]
  },
  {
    id: "slang-028",
    slang: "ngl",
    origin: "Not Gonna Lie - honest admission shorthand from internet culture adopted in crypto.",
    definition: "Prefacing a truthful but potentially harsh opinion.",
    example: "ngl this chart looks terrible",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Next gen ledger", "Non governance layer", "New gas limit"]
  },
  {
    id: "slang-029",
    slang: "fr fr",
    origin: "For Real For Real - double emphasis on truth from AAVE/internet slang.",
    definition: "Strong affirmation that something is genuine. Used for extra sincerity.",
    example: "This team is actually shipping fr fr",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Free real yield farm", "Frontier finance router", "Fractional reserve protocol"]
  },
  {
    id: "slang-030",
    slang: "ape",
    origin: "From 'ape in' meaning to buy aggressively without much thought, from DeFi summer 2020.",
    definition: "To buy a token impulsively with high conviction or FOMO. Often all-in.",
    example: "New meme just dropped ape",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Automated portfolio executor", "Asset protection escrow", "Advanced prediction engine"]
  },
  {
    id: "slang-031",
    slang: "send it",
    origin: "General internet slang for committing fully, popularized in crypto for risky trades.",
    definition: "Go all in on a position despite risks. Full commitment energy.",
    example: "Dip just hit send it",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Send-only transaction mode", "Secure node deployment", "Series investment tranche"]
  },
  {
    id: "slang-032",
    slang: "yolo",
    origin: "You Only Live Once - from 2010s culture, heavily used in crypto gambling.",
    definition: "Taking a massive risk because life is short. Classic degen mindset.",
    example: "Yolo'd my entire stack into this presale",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Yield optimizer liquidity pool", "Your on-chain ledger", "Yearly option"]
  },
  {
    id: "slang-033",
    slang: "full send",
    origin: "Intensified version of 'send it' popular in degen Discords and Twitter.",
    definition: "Maximum aggression on a trade or play with no safety net.",
    example: "Full send on this new farm lets go",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Full node sender", "Fund settlement", "Future ecosystem node"]
  },
  {
    id: "slang-034",
    slang: "smooth brain",
    origin: "From 4chan meaning low intelligence, self-deprecating in crypto for simple strategies.",
    definition: "Someone who doesn't overthink or lacks deep research. Playful insult.",
    example: "Smooth brain move but it worked",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Smart brain wallet", "Smooth transaction bridge", "Smoothing algorithm"]
  },
  {
    id: "slang-035",
    slang: "galaxy brain",
    origin: "Opposite of smooth brain, from meme culture for extremely complex high-level thinking.",
    definition: "Brilliant or next-level insight that most don't see. Used ironically too.",
    example: "His galaxy brain take on tokenomics was right",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Galactic yield aggregator", "Global brain network", "Gas abstraction layer"]
  },
  {
    id: "slang-036",
    slang: "rekt",
    origin: "From 'wrecked', popularized on /biz/ and Crypto Twitter for massive losses.",
    definition: "Suffering devastating financial losses. Often from leverage or rugs.",
    example: "Got rekt on that 50x short",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Real estate crypto token", "Recovery kit", "Rekt Defense protocol"]
  },
  {
    id: "slang-037",
    slang: "rugged",
    origin: "From 'rug pull' where devs drain liquidity, common since 2017 ICO era.",
    definition: "Being scammed when project team abandons or drains funds.",
    example: "Team sold all tokens we got rugged",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Rug-resistant governance", "Registered user group", "Revenue upgrade"]
  },
  {
    id: "slang-038",
    slang: "exit liquidity",
    origin: "Trading term for buyers who allow others to sell their bags at the top.",
    definition: "The people who buy the top so others can exit profitably. Usually derogatory.",
    example: "Retail providing exit liquidity again",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Exit scam prevention", "Liquidity exit ramp", "Early liquidity provider"]
  },
  {
    id: "slang-039",
    slang: "jeet",
    origin: "Indian slang for 'jittery' or weak seller, popularized in crypto for paper hands.",
    definition: "Someone who sells too early out of fear. Weak handed trader.",
    example: "All the jeets sold at the first red candle",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Joint execution token", "Just exit trade", "Junior elite trader"]
  },
  {
    id: "slang-040",
    slang: "paper hands",
    origin: "Opposite of diamond hands, from stock market memes adopted in crypto.",
    definition: "Weak hands that sell at the slightest dip. Lack of conviction.",
    example: "Paper hands sold the bottom again",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Paper trading simulation", "Passive hands strategy", "Portfolio hedge"]
  },
  {
    id: "slang-041",
    slang: "diamond hands",
    origin: "From WallStreetBets during GME saga, meaning unbreakable conviction.",
    definition: "Holding through extreme volatility and never selling. Ultimate conviction.",
    example: "Diamond hands through this bear market",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Diamon hands NFT collection", "Decentralized insurance", "Hard asset holder"]
  },
  {
    id: "slang-042",
    slang: "moonbag",
    origin: "Holding a large bag expecting it to moon (go up massively).",
    definition: "A position carried in hope of parabolic gains. Long-term conviction bag.",
    example: "Still holding my 2022 moonbag",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Moon mission badge", "Multi-chain bag", "Managed order book"]
  },
  {
    id: "slang-043",
    slang: "taking profits",
    origin: "Standard trading term turned meme when people sell during pumps.",
    definition: "Selling part or all of a position to realize gains. Often signals top.",
    example: "Taking profits here see you at the next dip",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Profit taking protocol", "Tax optimization tool", "Token profit share"]
  },
  {
    id: "slang-044",
    slang: "flipping",
    origin: "Quickly buying and selling NFTs or tokens for small profits.",
    definition: "Short-term trading strategy focused on quick flips rather than holding.",
    example: "Been flipping Base memes all week",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Flip side chain", "Financial liquidity pool", "Fast layer protocol"]
  },
  {
    id: "slang-045",
    slang: "sniper",
    origin: "From bot users who snipe new launches in the first seconds.",
    definition: "Someone who buys brand new tokens extremely early using tools.",
    example: "Sniper got in at 2k MC",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Smart node indexer", "Secure NFT picker", "Signal notifier"]
  },
  {
    id: "slang-046",
    slang: "alpha",
    origin: "From Wall Street meaning insider information, adopted in crypto for early signals.",
    definition: "High quality non-public information or edge that can lead to gains.",
    example: "Dropping some alpha on this new narrative",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Automated liquidity allocator", "Alpha version token", "Advanced protocol hub"]
  },
  {
    id: "slang-047",
    slang: "mooning",
    origin: "Classic crypto term for price going parabolic to the moon.",
    definition: "Price increasing dramatically and rapidly. Major bull move.",
    example: "PEPE is mooning again",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Moon network token", "Managed order optimizer", "Multi chain onboarding"]
  },
  {
    id: "slang-048",
    slang: "crabbing",
    origin: "Sideways price action resembling a crab's movement.",
    definition: "Market moving in a tight range with no clear direction. Boring consolidation.",
    example: "BTC crabbing between 90k-95k for weeks",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Cross chain bridge", "Crypto rabbit token", "Consolidation robot"]
  },
  {
    id: "slang-049",
    slang: "maxi",
    origin: "Short for maximalist, from Bitcoin maximalists in early days.",
    definition: "Extreme believer in one chain or asset above all others. Tribal.",
    example: "Bitcoin maxi vs Ethereum maxi wars again",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Maximum yield index", "Market accelerator", "Multi asset index"]
  },
  {
    id: "slang-050",
    slang: "normie",
    origin: "From internet culture for mainstream non-degen people.",
    definition: "Regular person outside crypto culture. Often used derogatorily by degens.",
    example: "Normies are finally waking up to crypto",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Normal yield miner", "New order routing", "Network optimizer"]
  },
    {
    id: "slang-051",
    slang: "pumping",
    origin: "Classic market slang from traditional finance adopted by Crypto Twitter for rapid upward price action.",
    definition: "Price moving up aggressively with strong buying pressure. Often creates FOMO.",
    example: "This narrative is pumping hard today",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Protocol upgrade module", "Public mempool processor", "Price utility miner"]
  },
  {
    id: "slang-052",
    slang: "dumping",
    origin: "Opposite of pumping, used since early Bitcoin days for heavy selling pressure.",
    definition: "Price crashing due to heavy sell orders. Creates panic and liquidations.",
    example: "Whales dumping right before weekend",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Decentralized utility mining pool", "Data upload mechanism", "Dump protection protocol"]
  },
  {
    id: "slang-053",
    slang: "bleeding",
    origin: "From red candlesticks looking like bleeding, popular during prolonged bear markets.",
    definition: "Slow continuous losses over time. Emotional drain from watching portfolio shrink.",
    example: "Portfolio been bleeding for 3 weeks straight",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Block explorer indexing", "Bridge liquidity extractor", "Beta release testing"]
  },
  {
    id: "slang-054",
    slang: "breaking out",
    origin: "Technical analysis term for price moving above resistance with volume.",
    definition: "Bullish price movement escaping a consolidation range upward.",
    example: "BTC breaking out of this 4 month range",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Bridge outage recovery", "Breakthrough oracle", "Beta rollout"]
  },
  {
    id: "slang-055",
    slang: "support",
    origin: "Technical analysis from traditional markets, heavily used in crypto charting.",
    definition: "Price level where buying interest is expected to prevent further decline.",
    example: "90k acting as strong support again",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Smart order routing protocol", "Sybil prevention tool", "Staking support layer"]
  },
  {
    id: "slang-056",
    slang: "resistance",
    origin: "Technical analysis counterpart to support, where selling pressure caps upside.",
    definition: "Price level where sellers typically overpower buyers and push price down.",
    example: "105k is major resistance watch for rejection",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Resistant smart contract", "Revenue sharing system", "Rate limit enforcer"]
  },
  {
    id: "slang-057",
    slang: "accumulating",
    origin: "From smart money behavior in traditional finance, meaning quietly buying dips.",
    definition: "Stealthily buying large amounts over time at lower prices. Accumulation phase.",
    example: "Institutions been accumulating under 80k",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Automated compounding module", "Asset custody solution", "Alpha community list"]
  },
  {
    id: "slang-058",
    slang: "distributing",
    origin: "Opposite of accumulating — smart money selling bags to retail at highs.",
    definition: "Quietly selling large positions into strength. Often precedes major dumps.",
    example: "Whales distributing into this pump",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Decentralized distribution protocol", "Dividend distribution", "Data dissemination layer"]
  },
  {
    id: "slang-059",
    slang: "shaking out",
    origin: "Market manipulation tactic to force weak hands to sell before big move up.",
    definition: "Deliberate volatility to liquidate leveraged positions and scare retail.",
    example: "Classic shakeout before next leg up",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Sybil attack handler", "Secure handshake protocol", "Shareholder outreach"]
  },
  {
    id: "slang-060",
    slang: "buy the dip",
    origin: "Classic advice from traditional investing turned crypto mantra since 2017.",
    definition: "Strategy of purchasing during price corrections expecting recovery.",
    example: "Always buy the dip never gets old",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Automated dip buyer bot", "Burn in dip mechanism", "Bridge deposit interface"]
  },
  {
    id: "slang-061",
    slang: "floor sweep",
    origin: "NFT culture term for buying the cheapest listed NFTs in a collection.",
    definition: "Aggressively buying lowest priced items to raise the floor price.",
    example: "Whale doing massive floor sweep on this collection",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Floor price oracle", "Foundation sweepstake", "Fast liquidity swap"]
  },
  {
    id: "slang-062",
    slang: "1/1",
    origin: "NFT terminology for one-of-one unique pieces, contrasting with generative collections.",
    definition: "Ultra rare single edition NFT. Highest prestige in many collections.",
    example: "Just copped this insane 1/1 for 420 ETH",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["One to one bridging", "Layer 1 scaling solution", "Single chain deployment"]
  },
  {
    id: "slang-063",
    slang: "points farming",
    origin: "Emerged during 2024 airdrop meta on projects like Blast, EigenLayer, and Monad.",
    definition: "Grinding activities to earn project points hoping for future airdrop.",
    example: "Been points farming on 12 chains this month",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Protocol incentive layer", "Proof of farming", "Points based DEX"]
  },
  {
    id: "slang-064",
    slang: "sybil",
    origin: "From Greek mythology multiple identities, used for multi-account farming abuse.",
    definition: "Using multiple wallets to farm rewards dishonestly. Often results in bans.",
    example: "Project just banned 50k sybil wallets",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Sybil resistant oracle", "Secure identity bridge", "Synthetic asset builder"]
  },
  {
    id: "slang-065",
    slang: "airdrop farming",
    origin: "Strategy popularized in 2023-2025 across Layer 2s and new L1s.",
    definition: "Performing on-chain actions specifically to qualify for token airdrops.",
    example: "Swapped 100 times just for airdrop farming",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Automated reward distributor", "Airdrop claim farm", "Alpha farming tool"]
  },
  {
    id: "slang-066",
    slang: "shipping",
    origin: "Builder culture term from tech startups meaning actually delivering product.",
    definition: "Releasing working software instead of just talking. Respected in crypto.",
    example: "Real ones shipping while others post roadmaps",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Ship-to-chain logistics", "Secure hardware integration", "Smart contract shipping"]
  },
  {
    id: "slang-067",
    slang: "vaporware",
    origin: "From 90s tech for promised but never delivered products, common critique in crypto.",
    definition: "Project with big promises and marketing but no actual delivery.",
    example: "That L1 is pure vaporware 3 years later",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Virtual reality token", "Vapor phase protocol", "Verified roadmap"]
  },
  {
    id: "slang-068",
    slang: "wen",
    origin: "Deliberate misspelling of 'when' used in crypto for impatiently asking launch dates.",
    definition: "Mocking way to ask when something will happen. Meme of impatience.",
    example: "Wen token wen airdrop wen moon",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Web3 education network", "Wallet enablement node", "Weekly earnings notifier"]
  },
  {
    id: "slang-069",
    slang: "soon tm",
    origin: "Soon™ - ironic crypto timeline meme acknowledging endless delays.",
    definition: "Vague promise of imminent launch that never arrives. Builder sarcasm.",
    example: "Mainnet launch soon tm",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Smart order execution", "Secure timestamp module", "Season ticket miner"]
  },
  {
    id: "slang-070",
    slang: "building in public",
    origin: "Transparency movement in web3 where devs share progress live on Twitter.",
    definition: "Developing openly with community feedback and visibility.",
    example: "Love this team for building in public every day",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Public buildathon event", "Blockchain in public ledger", "Builder insurance pool"]
  },
  {
    id: "slang-071",
    slang: "anon builder",
    origin: "Pseudonymous developers who ship without revealing identity.",
    definition: "Developer who remains anonymous while delivering high quality work.",
    example: "Respect to the anon builder who just dropped v2",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Anonymous build relay", "Anon liquidity builder", "Alpha notifier builder"]
  },
  {
    id: "slang-072",
    slang: "grail",
    origin: "NFT term for the ultimate must-have item in a collection, from Holy Grail.",
    definition: "The rarest or most desired NFT in a set. Ultimate flex.",
    example: "Finally got the black grail after 6 months",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Governance rail system", "Global reward asset", "Generative rarity index"]
  },
  {
    id: "slang-073",
    slang: "mid",
    origin: "From internet slang meaning mediocre, heavily used to critique NFT collections.",
    definition: "Average or unimpressive quality. Used to dismiss projects.",
    example: "This new collection is straight mid",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Multi chain index", "Mid tier yield", "Metadata identifier"]
  },
  {
    id: "slang-074",
    slang: "stealth mint",
    origin: "NFT launch strategy where mint happens without announcement to prevent bots.",
    definition: "Surprise mint with no pre-marketing. Rewards true community.",
    example: "They did a stealth mint and it sold out in 47 seconds",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Stealth mode chain", "Secure mint protocol", "Staked minting"]
  },
  {
    id: "slang-075",
    slang: "CC0",
    origin: "Creative Commons Zero - public domain license popular in NFT art and PFP projects.",
    definition: "Fully public domain NFT allowing anyone to use commercially. Anti-gatekeeping.",
    example: "This CC0 collection lets anyone build on top",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Carbon credit offset", "Chain consensus zero", "Community coin zero"]
  },
  {
    id: "slang-076",
    slang: "on-chain",
    origin: "Anything stored or executed directly on the blockchain versus off-chain.",
    definition: "Data or activity fully recorded and verifiable on blockchain.",
    example: "Fully on-chain game just dropped",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["On ramp chain", "Optimized chain", "Oracle network"]
  },
  {
    id: "slang-077",
    slang: "real yield",
    origin: "Contrast to inflationary token emissions, popularized in 2023 DeFi.",
    definition: "Sustainable yield from actual revenue rather than new token printing.",
    example: "Finally some protocols offering real yield",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Revenue yield layer", "Realized yearly earnings", "Risk adjusted yield"]
  },
  {
    id: "slang-078",
    slang: "ponzi yield",
    origin: "Critique of unsustainable high APY farms reliant on new deposits.",
    definition: "Yield paid from new users rather than real revenue. High risk.",
    example: "That 800% APY farm is pure ponzi yield",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Pooled optimized yield", "Protocol incentive yield", "Premium on-chain yield"]
  },
  {
    id: "slang-079",
    slang: "LP",
    origin: "Liquidity Provider - core DeFi role since Uniswap launch in 2018.",
    definition: "Someone who supplies tokens to liquidity pools to earn fees.",
    example: "Been LPing on this pair for 8 months",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Layer protocol", "Liquidity portal", "Long position"]
  },
  {
    id: "slang-080",
    slang: "yield chaser",
    origin: "Degens who constantly move funds between highest APY opportunities.",
    definition: "Someone always hunting the best yields across chains and protocols.",
    example: "True yield chaser never sleeps",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Yield calculator", "Chain yield aggregator", "Young crypto adopter"]
  },
  {
    id: "slang-081",
    slang: "tribalism",
    origin: "Chain maximalism and community wars common since Bitcoin vs altcoin debates.",
    definition: "Blind loyalty to one blockchain over others. Creates toxicity.",
    example: "The tribalism in this space is getting ridiculous",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Tribal governance model", "Token bridge alliance", "Trust based system"]
  },
  {
    id: "slang-082",
    slang: "OG",
    origin: "Original Gangster - from hip hop, meaning early participant in crypto.",
    definition: "Veteran who was in crypto before 2017 bull run. Respected status.",
    example: "Only OGs remember 2017 ICO mania",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["On-chain governance", "Optimized gas", "Original genesis"]
  },
  {
    id: "slang-083",
    slang: "nocoiner",
    origin: "Term for people who refuse to buy any cryptocurrency, coined by Bitcoiners.",
    definition: "Person who missed or actively rejects crypto. Often used mockingly.",
    example: "Still a nocoiner in 2026 sad",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["No coin protocol", "Newcomer miner", "Non custodial owner"]
  },
  {
    id: "slang-084",
    slang: "hfsp",
    origin: "Abbreviation of 'have fun staying poor' used by Bitcoin maxis.",
    definition: "Shorter version of the taunt toward crypto skeptics.",
    example: "Still no BTC hfsp",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["High frequency smart pool", "Hard fork safety protocol", "High yield farming pool"]
  },
  {
    id: "slang-085",
    slang: "whitelist",
    origin: "Early access list for NFT mints and token sales before public launch.",
    definition: "Approved list giving priority access to mint or buy. Now often allowlist.",
    example: "Made it onto the whitelist for this drop",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Wallet health list", "White label chain", "Whale liquidity tool"]
  },
  {
    id: "slang-086",
    slang: "fcfs",
    origin: "First Come First Served - mint mechanic where speed determines success.",
    definition: "Sale where earliest participants get in before supply runs out.",
    example: "This mint is fcfs better be fast",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Fast chain finality system", "Fee calculation service", "Future claim funding system"]
  },
  {
    id: "slang-087",
    slang: "goblintown",
    origin: "NFT project that popularized ugly/chaotic art style and degen culture in 2022.",
    definition: "Chaotic, weird, or lowbrow aesthetic embraced ironically in crypto.",
    example: "This collection giving major goblintown vibes",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Goblin town token", "Global bridge town", "Governance town hall"]
  },
  {
    id: "slang-088",
    slang: "it's giving",
    origin: "From TikTok/Vine culture meaning 'it has the vibe of', adopted in crypto.",
    definition: "Describing aesthetic or energy something evokes. Meme format.",
    example: "This chart it's giving 2021 bull run",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Intent giver protocol", "Image generation", "Interactive governance"]
  },
  {
    id: "slang-089",
    slang: "let him cook",
    origin: "From Twitch/YouTube cooking streams meaning let someone execute their plan.",
    definition: "Encouragement to let a builder or trader continue without interference.",
    example: "Dev cooking something big let him cook",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Liquidity cook protocol", "Ledger cook optimization", "Layer cook"]
  },
  {
    id: "slang-090",
    slang: "eli5",
    origin: "Explain Like I'm 5 - from Reddit, used when asking for simple breakdowns.",
    definition: "Request for extremely simplified explanation of complex crypto topic.",
    example: "eli5 how this new L2 works",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Elite layer 5", "Encrypted ledger index", "Early liquidity incentive"]
  },
  {
    id: "slang-091",
    slang: "just asking questions",
    origin: "Passive aggressive way to spread FUD while pretending neutrality.",
    definition: "Often used by bears or competitors to undermine projects subtly.",
    example: "Just asking questions but why is their treasury so low",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Joker alpha questions", "Join ask queue", "Judgmental ask system"]
  },
  {
    id: "slang-092",
    slang: "number go up",
    origin: "Simple philosophy of crypto believers focused purely on price appreciation.",
    definition: "Core motivation for many: price increasing equals success.",
    example: "Philosophy is simple number go up",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["NGU token", "Network growth utility", "New governance upgrade"]
  },
  {
    id: "slang-093",
    slang: "ser this is a Wendy's",
    origin: "Meme response telling someone their question/complaint is out of place.",
    definition: "Way to dismiss irrelevant or Karen-like behavior in chat.",
    example: "Ser this is a Wendy's take your rant elsewhere",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Service Wendy's integration", "Secure Wendy's DAO", "Sentiment watcher"]
  },
  {
    id: "slang-094",
    slang: "rotate",
    origin: "Moving capital from one narrative or asset to the next hot sector.",
    definition: "Selling current bags to buy into emerging narratives or cycles.",
    example: "Time to rotate from memes into AI agents",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Rotation protocol", "Risk optimizer tool", "Revenue allocator"]
  },
  {
    id: "slang-095",
    slang: "conviction",
    origin: "Level of belief in a position or project determining hold strength.",
    definition: "Strong belief that keeps you holding despite volatility.",
    example: "My conviction on this one is unbreakable",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Conviction voting system", "Consensus conviction layer", "Contract conviction"]
  },
  {
    id: "slang-096",
    slang: "local top",
    origin: "Technical analysis for short-term peak before correction.",
    definition: "Temporary high point in a larger trend. Often followed by pullback.",
    example: "Feels like local top forming here",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Local topology oracle", "Locked token position", "Layer one top"]
  },
  {
    id: "slang-097",
    slang: "generational bottom",
    origin: "Belief that current prices represent historic buying opportunity.",
    definition: "Extremely low price level not seen again for decades.",
    example: "This is generational bottom load up",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Generation bridge bottom", "Global bottom signal", "Governance bottom layer"]
  },
  {
    id: "slang-098",
    slang: "catching knives",
    origin: "Trying to buy falling assets too early, dangerous like catching falling knives.",
    definition: "Buying during sharp downtrend hoping for reversal. High risk.",
    example: "Stop catching knives wait for capitulation",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Knife edge protocol", "Catch and release yield", "Crypto knife defense"]
  },
  {
    id: "slang-099",
    slang: "private alpha",
    origin: "Insider information shared only in paid groups or Discords.",
    definition: "High quality signals not available to public CT.",
    example: "Got this play from private alpha group",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Private chain alpha", "Protocol access layer", "Premium alpha feed"]
  },
  {
    id: "slang-100",
    slang: "weak hands",
    origin: "Traders who sell at first sign of trouble. Counterpart to strong hands.",
    definition: "Low conviction holders who panic easily. Provides exit liquidity.",
    example: "Weak hands getting shaken out again",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Wallet health analyzer", "Weak hash rate", "Weighted hands strategy"]
  },
    {
    id: "slang-101",
    slang: "Bitcoin maxi",
    origin: "Coined in early Bitcoin community to describe uncompromising believers in BTC supremacy.",
    definition: "Someone who believes Bitcoin is the only real money and all altcoins are scams. Extreme tribal maximalist.",
    example: "Bitcoin maxi refusing to touch any L2 still stacking sats",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Bitcoin maximal index fund", "BTC mining accelerator", "Bitcoin macro analyzer"]
  },
  {
    id: "slang-102",
    slang: "Ethereum maxi",
    origin: "Counterpart to Bitcoin maxi, emerged during DeFi summer defending ETH as the settlement layer.",
    definition: "Die-hard believer that Ethereum and its ecosystem will dominate all other chains.",
    example: "Ethereum maxi arguing L2s will eat everything else",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["ETH yield maximizer", "Ethereum mainnet advocate", "Energy efficient maxi"]
  },
  {
    id: "slang-103",
    slang: "chain maxi",
    origin: "Generalized term for maximalists loyal to one specific blockchain over others.",
    definition: "Extreme defender of a single chain, often dismissing competitors as inferior.",
    example: "Solana chain maxi fighting Base maxi again",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Cross chain maximizer", "Chain security auditor", "Consensus mechanism"]
  },
  {
    id: "slang-104",
    slang: "early adopter",
    origin: "Classic term from technology diffusion theory, heavily used in crypto for pre-2017 OGs.",
    definition: "Person who gets into projects or narratives before they become mainstream.",
    example: "Early adopter of this narrative already up 40x",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Early access drop", "Adoption rate tracker", "Early liquidity adder"]
  },
  {
    id: "slang-105",
    slang: "gated",
    origin: "NFT and community term for projects with exclusive access requirements.",
    definition: "Exclusive or restricted entry, often via hold requirements or allowlists.",
    example: "This alpha group is super gated",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Gas gated transaction", "Governance access token", "Guarded treasury"]
  },
  {
    id: "slang-106",
    slang: "allowlist",
    origin: "Modern politically correct replacement for whitelist in web3 projects.",
    definition: "Approved list for early access to mints, sales, or airdrops.",
    example: "Made the allowlist for the next bluechip drop",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Allowance list protocol", "All chain whitelist", "Automated liquidity list"]
  },
  {
    id: "slang-107",
    slang: "community alpha",
    origin: "Public signals and research shared openly versus paid private groups.",
    definition: "Actionable insights coming from the broader community rather than insiders.",
    example: "This play was pure community alpha",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Community airdrop allocator", "Consensus alpha layer", "Common alpha feed"]
  },
  {
    id: "slang-108",
    slang: "signal",
    origin: "From military/intelligence meaning valuable information vs noise in crypto Twitter.",
    definition: "High quality actionable information worth paying attention to.",
    example: "This tweet is actual signal ignore the rest",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Signal protocol bridge", "Smart indicator layer", "Sybil identifier"]
  },
  {
    id: "slang-109",
    slang: "noise",
    origin: "Counterpart to signal, referring to low value hype and spam in the ecosystem.",
    definition: "Useless chatter, shilling, and distractions in crypto discussions.",
    example: "CT right now is 90% noise 10% signal",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Network optimization engine", "Noise cancellation protocol", "New order initiator"]
  },
  {
    id: "slang-110",
    slang: "floor is lava",
    origin: "From children's game 'the floor is lava', used in NFT trading when prices are volatile.",
    definition: "Warning that the floor price is about to crash hard. Time to sell.",
    example: "Floor is lava on this collection rn",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Floor liquidity vault", "Fast lava bridge", "Floor analysis validator"]
  },
  {
    id: "slang-111",
    slang: "diamond handing",
    origin: "Continuous form of diamond hands, meaning actively holding strong.",
    definition: "The act of stubbornly holding through dips with conviction.",
    example: "Been diamond handing this bag since genesis",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Diamond yield handler", "Decentralized hand protocol", "Degen hand index"]
  },
  {
    id: "slang-112",
    slang: "trait sniping",
    origin: "NFT culture for targeting specific rare traits during mint or secondary market.",
    definition: "Hunting for NFTs with the rarest visual or attribute combinations.",
    example: "Spent all night trait sniping for the laser eyes",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Trait signaling protocol", "Smart NFT sniper", "Transaction sniper"]
  },
  {
    id: "slang-113",
    slang: "holy grail",
    origin: "NFT term for the absolute best or rarest item possible in a collection.",
    definition: "The ultimate desirable asset that collectors chase endlessly.",
    example: "That mutant ape is the holy grail of the collection",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Holy Grail token", "High reward asset layer", "Hidden governance rail"]
  },
  {
    id: "slang-114",
    slang: "free mint",
    origin: "NFT launch where minting costs only gas fees, popular for community growth.",
    definition: "Mint available at no cost beyond transaction fees. High accessibility.",
    example: "They dropped a free mint and it still rugged",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Free market initiative", "Fee rebate mint", "Foundation mint"]
  },
  {
    id: "slang-115",
    slang: "pre-reveal",
    origin: "NFT phase where metadata and images are hidden until reveal event.",
    definition: "Period before NFT traits and art are shown. Creates hype and speculation.",
    example: "Still in pre-reveal but floor already 5 ETH",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Pre-release validator", "Protocol reveal engine", "Private reveal group"]
  },
  {
    id: "slang-116",
    slang: "testnet grinder",
    origin: "Degens who farm testnet points and interactions hoping for mainnet rewards.",
    definition: "Someone who spends excessive time on testnets for potential future airdrops.",
    example: "True testnet grinder with 400 transactions daily",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Test network guardian", "Grinding test optimizer", "Token grinder"]
  },
  {
    id: "slang-117",
    slang: "mainnet migrator",
    origin: "Projects and users moving from testnet or old chain to production mainnet.",
    definition: "User who bridges or moves assets to the live production network.",
    example: "All my liquidity is mainnet migrator now",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Main net optimizer", "Migration tool", "Multi net aggregator"]
  },
  {
    id: "slang-118",
    slang: "governance maxi",
    origin: "Maximalist focused on participating heavily in DAO voting and proposals.",
    definition: "Person obsessed with on-chain governance and voting power.",
    example: "Governance maxi with 2% of total voting supply",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Governance maximum yield", "Global governance index", "Gauge maxi"]
  },
  {
    id: "slang-119",
    slang: "veToken holder",
    origin: "Vote-escrowed token holders in Curve-style protocols with time-locked voting power.",
    definition: "User who locks tokens long-term for boosted yields and governance rights.",
    example: "veToken holder for 4 years straight",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Very efficient token", "Vested escrow token", "Validator escrow"]
  },
  {
    id: "slang-120",
    slang: "gauge voter",
    origin: "Curve Finance specific term for voting on liquidity gauge weights.",
    definition: "Participant who votes to direct emissions to specific pools for bribes.",
    example: "Making bank as a gauge voter this epoch",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Gas gauge voter", "Governance voter", "Global gauge system"]
  },
  {
    id: "slang-121",
    slang: "doxxed",
    origin: "Opposite of anon - someone who has publicly revealed their real identity.",
    definition: "Publicly known real name and background. Higher personal risk in crypto.",
    example: "Dev just got doxxed by some anon account",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Documented on-chain", "Decentralized oracle", "Dox prevention tool"]
  },
  {
    id: "slang-122",
    slang: "pseudonymous",
    origin: "Using a consistent online persona without revealing real identity.",
    definition: "Operating under a fake name while maintaining reputation. Common for builders.",
    example: "Most respected devs are still pseudonymous",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Pseudo random name", "Protocol pseudonym", "Public synonym"]
  },
  {
    id: "slang-123",
    slang: "stealth mode",
    origin: "Startup culture where teams build quietly without announcing until ready.",
    definition: "Working on a project in secret to avoid hype and competition.",
    example: "Team in stealth mode cooking something insane",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Stealth transaction mode", "Secure stealth chain", "Stealth launch bot"]
  },
  {
    id: "slang-124",
    slang: "building through the bear",
    origin: "Builder ethos of continuing development during market downturns.",
    definition: "Shipping product and grinding while prices are low. Long-term mindset.",
    example: "Real builders keep building through the bear",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Bear market builder fund", "Bridge through bear", "Bear resistance protocol"]
  },
  {
    id: "slang-125",
    slang: "wen launch",
    origin: "Extended 'wen' meme specifically asking for project token or mainnet launch date.",
    definition: "Impatient demand for when a project will actually go live.",
    example: "Wen launch ser my portfolio needs this",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Web launch protocol", "When launch tracker", "Wallet enablement"]
  },
  {
    id: "slang-126",
    slang: "wen token",
    origin: "Most common 'wen' variant pressuring teams for token generation event.",
    definition: "Demanding when the project will release its native token.",
    example: "Wen token been asking for 14 months",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["When token distribution", "Web3 token network", "Wallet token"]
  },
  {
    id: "slang-127",
    slang: "we're all gonna make it",
    origin: "Full version of WAGMI used both ironically and sincerely in bull markets.",
    definition: "Optimistic communal hope that the entire community will succeed.",
    example: "We're all gonna make it even the jeets",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["WAGMI token launch", "Wallet guardian alliance", "Wealth allocation model"]
  },
  {
    id: "slang-128",
    slang: "enjoy your bags",
    origin: "Sarcastic farewell to someone who bought the top or is left holding worthless assets.",
    definition: "Mocking phrase used to taunt those stuck with bad investments.",
    example: "You bought at 80k enjoy your bags",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Enjoy yield bags", "Encrypted bag system", "Early bag holder"]
  },
  {
    id: "slang-129",
    slang: "up only",
    origin: "Meme belief that prices should only increase in a healthy bull market.",
    definition: "Expectation or desire for continuous upward price movement.",
    example: "This narrative is up only from here",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Utility protocol", "Upward optimizer", "Universal pool"]
  },
  {
    id: "slang-130",
    slang: "number go down",
    origin: "Ironic counterpart to number go up during bear markets.",
    definition: "Acknowledgment or mockery of falling prices and losses.",
    example: "Portfolio experiencing number go down",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["NGD token", "Network growth down", "New governance down"]
  },
  {
    id: "slang-131",
    slang: "asking for a friend",
    origin: "Classic way to ask embarrassing or obvious questions while pretending detachment.",
    definition: "Passive way to inquire about something potentially revealing.",
    example: "How do I claim my airdrop asking for a friend",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Alpha friend network", "Asking framework", "Anonymous friend query"]
  },
  {
    id: "slang-132",
    slang: "multichain",
    origin: "Projects operating across multiple blockchains simultaneously.",
    definition: "Strategy or project that deploys on more than one chain for maximum reach.",
    example: "This team going full multichain",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Multi yield chain", "Main chain aggregator", "Meta chain"]
  },
  {
    id: "slang-133",
    slang: "open edition",
    origin: "NFT mint with unlimited supply, popularized by projects like TimePieces.",
    definition: "Mint where anyone can get one with no supply cap during the window.",
    example: "Open edition just dropped everyone eating",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Open chain edition", "Optimized edition", "Oracle edition"]
  },
  {
    id: "slang-134",
    slang: "surprise drop",
    origin: "Unannounced NFT or token release to reward active community.",
    definition: "Unexpected launch designed to catch bots off guard.",
    example: "They did a surprise drop at 2am",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Surprise protocol drop", "Secure drop mechanism", "Signal drop"]
  },
  {
    id: "slang-135",
    slang: "announced mint",
    origin: "NFT drop with heavy pre-marketing and set date/time.",
    definition: "Publicly scheduled mint with full hype campaign beforehand.",
    example: "This announced mint sold out in 3 minutes",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Announced mainnet", "Alpha mint", "Automated mint"]
  },
  {
    id: "slang-136",
    slang: "metadata",
    origin: "Technical NFT term for the JSON file containing traits and properties.",
    definition: "The actual data defining what an NFT looks like and its attributes.",
    example: "Their metadata is pure fire",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Meta data oracle", "Mainnet data aggregator", "Multi data layer"]
  },
  {
    id: "slang-137",
    slang: "power user",
    origin: "User who deeply engages with protocols beyond basic transactions.",
    definition: "Advanced participant who maximizes features and earns the most rewards.",
    example: "Only power users got the big airdrop",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Protocol power layer", "Proof of user", "Premium user"]
  },
  {
    id: "slang-138",
    slang: "delegate",
    origin: "DAO governance where users assign voting power to trusted representatives.",
    definition: "Someone entrusted with voting rights by token holders.",
    example: "Voted for my favorite delegate again",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Decentralized delegate", "Deep liquidity gate", "Dynamic allocation"]
  },
  {
    id: "slang-139",
    slang: "briber",
    origin: "Curve wars and gauge voting culture where protocols pay for votes.",
    definition: "Project or entity offering incentives to influence governance votes.",
    example: "The biggest briber this epoch",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Bridge briber", "Builder reward", "Block reward"]
  },
  {
    id: "slang-140",
    slang: "sustainable yield",
    origin: "DeFi ideal of yields backed by real revenue rather than emissions.",
    definition: "Long-term viable returns that don't rely on token inflation.",
    example: "Finally found some sustainable yield",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Sybil yield", "Smart yield utility", "Series yield"]
  },
  {
    id: "slang-141",
    slang: "inflationary",
    origin: "Criticism of tokens with continuous high emission schedules.",
    definition: "Token model that constantly prints new supply, diluting holders.",
    example: "Avoid that inflationary garbage",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Inflation resistance", "Initial farming", "Integrated yield"]
  },
  {
    id: "slang-142",
    slang: "roadmap",
    origin: "Standard project planning document in crypto often criticized as vaporware.",
    definition: "Public timeline of planned features and milestones.",
    example: "Their roadmap is actually getting delivered",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Route map protocol", "Real optimization map", "Revenue allocation"]
  },
  {
    id: "slang-143",
    slang: "move fast break things",
    origin: "Facebook motto adapted ironically in crypto for rapid iteration culture.",
    definition: "Philosophy of shipping quickly even with imperfections.",
    example: "We move fast break things in web3",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Mobile fast bridge", "Market fast breaker", "Meta fast token"]
  },
  {
    id: "slang-144",
    slang: "we're building",
    origin: "Defensive response from teams when criticized during bear markets.",
    definition: "Focus on actual development instead of hype or price.",
    example: "Ignore the noise we're building",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Web builder", "Wallet building", "Weak building"]
  },
  {
    id: "slang-145",
    slang: "it's fine",
    origin: "Minimizing version of 'this is fine' dog meme.",
    definition: "Downplaying losses or problems with false calm.",
    example: "Portfolio -65% it's fine",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Insurance fine", "Integrated fine tuning", "Initial finality"]
  },
  {
    id: "slang-146",
    slang: "all good",
    origin: "Casual reassurance used after volatile events or small issues.",
    definition: "Everything is okay despite minor setbacks. Optimistic cope.",
    example: "Wick to 82k then back all good",
    vibe: "neutral",
    difficulty: "elite",
    distractors: ["Allowance good", "Alpha good", "Automated good"]
  },
  {
    id: "slang-147",
    slang: "not great",
    origin: "Understatement for bad situations in crypto Twitter.",
    definition: "Mild way to say something is performing poorly.",
    example: "This week not great",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Network great", "New governance", "Noise gate"]
  },
  {
    id: "slang-148",
    slang: "series of tubes",
    origin: "Senator Ted Stevens' 2006 description of the internet, meme'd in crypto.",
    definition: "Ironic way to describe blockchain or internet infrastructure.",
    example: "The internet is a series of tubes",
    vibe: "chaotic",
    difficulty: "elite",
    distractors: ["Secure tube protocol", "Smart order tubes", "Series upgrade"]
  },
  {
    id: "slang-149",
    slang: "based builder",
    origin: "Combination of 'based' and builder for authentic developers doing real work.",
    definition: "Genuine, high-integrity person actually shipping product.",
    example: "Huge respect to every based builder",
    vibe: "bullish",
    difficulty: "elite",
    distractors: ["Base chain builder", "Backward builder", "Bridge builder"]
  },
  {
    id: "slang-150",
    slang: "rekt by the market",
    origin: "Personal responsibility version of getting rekt during market moves.",
    definition: "Being financially destroyed by broader market conditions or bad timing.",
    example: "Got rekt by the market again classic",
    vibe: "bearish",
    difficulty: "elite",
    distractors: ["Recovery market kit", "Real market education", "Risk market tool"]
  }
];