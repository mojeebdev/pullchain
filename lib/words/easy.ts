export type Difficulty = 'easy';
export interface Word {
  id: string;
  term: string;
  category: string;
  definition: string;
  useCase: string;
  trenchExample: string;
  difficulty: Difficulty;
  distractors: [string, string, string];
}
export const easyWords: Word[] = [
  {
    id: "easy-001",
    term: "HODL",
    category: "Slang",
    definition: "Holding onto your crypto for the long term no matter how much the price drops. The word started as a typo for 'hold' and became a popular mindset.",
    useCase: "Buying Bitcoin in 2020 and refusing to sell even when it dropped 50% during the crash.",
    trenchExample: "Down 70% but still HODLing, paper hands selling at the bottom again.",
    difficulty: "easy",
    distractors: [
      "Selling your crypto automatically when it drops below a set price",
      "Buying more every time the price goes down a certain amount",
      "Trading daily to catch small price movements"
    ]
  },
  {
    id: "easy-002",
    term: "FOMO",
    category: "Slang",
    definition: "The fear of missing out when you see prices pumping fast. It pushes people to buy without thinking.",
    useCase: "Seeing a memecoin go up 500% in hours and buying some immediately.",
    trenchExample: "FOMO got me again, aped into this coin at the top.",
    difficulty: "easy",
    distractors: [
      "The fear that your investments will go to zero",
      "Waiting patiently for the perfect entry price",
      "Feeling calm when the market is crashing"
    ]
  },
  {
    id: "easy-003",
    term: "FUD",
    category: "Slang",
    definition: "Fear, uncertainty and doubt spread to scare people into selling. It often comes from bad news or rumors.",
    useCase: "Reading negative headlines about regulation and thinking of selling your coins.",
    trenchExample: "Ignore the FUD bros, this is just the usual shakeout before the next leg up.",
    difficulty: "easy",
    distractors: [
      "Positive hype that makes prices go higher",
      "Detailed research reports about projects",
      "Community excitement when coins are pumping"
    ]
  },
  {
    id: "easy-004",
    term: "Wallet",
    category: "Security",
    definition: "A digital app or device that stores your crypto safely. It lets you send and receive coins using your keys.",
    useCase: "Setting up Metamask to connect to websites and use decentralized apps.",
    trenchExample: "Just moved everything to a fresh wallet, never reuse old ones after connecting to random sites.",
    difficulty: "easy",
    distractors: [
      "A physical metal coin that holds cryptocurrency",
      "A bank account for holding digital money",
      "Software that automatically trades for you"
    ]
  },
  {
    id: "easy-005",
    term: "Seed Phrase",
    category: "Security",
    definition: "A list of 12 or 24 random words that is the master backup for your wallet. Anyone who sees it can take your funds.",
    useCase: "Writing your seed phrase on paper and hiding it after creating a new wallet.",
    trenchExample: "Lost my seed phrase last year, still crying over the 8 ETH that went poof.",
    difficulty: "easy",
    distractors: [
      "The login password for your exchange account",
      "A recovery code for forgotten trading passwords",
      "The list of coins shown in your portfolio"
    ]
  },
  {
    id: "easy-006",
    term: "Private Key",
    category: "Security",
    definition: "A secret string of characters that proves you own your crypto. It lets you sign transactions to spend your coins.",
    useCase: "Signing a transaction with your private key when sending funds from your wallet.",
    trenchExample: "Never paste your private key anywhere online, that's how people get drained daily.",
    difficulty: "easy",
    distractors: [
      "The public address people send crypto to",
      "Your exchange account recovery code",
      "The password you use to unlock your wallet app"
    ]
  },
  {
    id: "easy-007",
    term: "Gas Fee",
    category: "DeFi",
    definition: "The small payment you make to the blockchain network every time you send crypto or interact with it. It covers the cost of processing.",
    useCase: "Paying higher gas to get your transaction confirmed faster during busy times.",
    trenchExample: "Gas fees killed me again on Ethereum, that swap cost more than the profit.",
    difficulty: "easy",
    distractors: [
      "The trading fee charged by exchanges",
      "Monthly subscription for wallet apps",
      "The price difference when swapping tokens"
    ]
  },
  {
    id: "easy-008",
    term: "NFT",
    category: "NFT",
    definition: "A one-of-a-kind digital collectible stored on the blockchain. It can be art, music, or virtual items.",
    useCase: "Buying a profile picture NFT and setting it as your avatar on social media.",
    trenchExample: "Just sniped a rare trait NFT for 0.5 ETH, this collection is heating up.",
    difficulty: "easy",
    distractors: [
      "A normal photo file you can copy freely",
      "A type of cryptocurrency used for payments",
      "A digital membership card for websites"
    ]
  },
  {
    id: "easy-009",
    term: "DeFi",
    category: "DeFi",
    definition: "Decentralized finance where you can lend, borrow, and earn interest directly on blockchain without banks.",
    useCase: "Putting your stablecoins into a lending pool to earn yield paid by borrowers.",
    trenchExample: "Finally moved my USDC to DeFi, getting 8% APY instead of 0.1% at the bank.",
    difficulty: "easy",
    distractors: [
      "A company-run crypto trading platform",
      "Government backed digital currency",
      "Software for calculating crypto taxes"
    ]
  },
  {
    id: "easy-010",
    term: "Airdrop",
    category: "Tokenomics",
    definition: "Free tokens sent to users' wallets as a marketing reward. Projects use them to attract attention.",
    useCase: "Checking your wallet after using a new dApp and finding unexpected free tokens.",
    trenchExample: "Claimed the $ARB airdrop and sold for 4 figures, thanks Arbitrum.",
    difficulty: "easy",
    distractors: [
      "Buying tokens at a special low price",
      "A fee when transferring between wallets",
      "Locking tokens for a long period"
    ]
  },
  {
    id: "easy-011",
    term: "Rug Pull",
    category: "Security",
    definition: "When the creators of a project suddenly take all the money and disappear. They abandon the community after raising funds.",
    useCase: "Investing in a new memecoin only to see the devs sell their tokens and the price crash to zero.",
    trenchExample: "Got rugged again on this shitcoin, devs dumped their allocation at launch.",
    difficulty: "easy",
    distractors: [
      "A big price increase after good news",
      "When the community votes to change the project",
      "A technical issue that temporarily stops trading"
    ]
  },
  {
    id: "easy-012",
    term: "Moon",
    category: "Slang",
    definition: "When the price of a coin goes up very high and very fast. People say a coin is mooning when it's pumping hard.",
    useCase: "Watching your small memecoin investment suddenly 10x in a week.",
    trenchExample: "This coin is actually mooning, 20x from my entry LFG.",
    difficulty: "easy",
    distractors: [
      "When the price slowly goes down over time",
      "A stable period where price doesn't change much",
      "The moment when a coin reaches its lowest price"
    ]
  },
  {
    id: "easy-013",
    term: "NGMI",
    category: "Slang",
    definition: "Not gonna make it. Used for people who miss good opportunities or make bad decisions in crypto.",
    useCase: "Selling your Bitcoin right before a big bull run starts.",
    trenchExample: "Sold at the bottom again, NGMI frens.",
    difficulty: "easy",
    distractors: [
      "A strategy for long term success",
      "When you are about to get rich",
      "Celebrating big gains with the community"
    ]
  },
  {
    id: "easy-014",
    term: "WAGMI",
    category: "Slang",
    definition: "We're all gonna make it. A positive phrase showing community belief that everyone will succeed together.",
    useCase: "Posting in a group chat during a market dip to keep spirits high.",
    trenchExample: "Bear market now but WAGMI in 2025, just keep stacking.",
    difficulty: "easy",
    distractors: [
      "Warning that the market will crash soon",
      "A strategy to sell everything before losses",
      "Saying that only a few people will succeed"
    ]
  },
  {
    id: "easy-015",
    term: "Diamond Hands",
    category: "Slang",
    definition: "Holding your crypto strongly even when prices drop a lot. It shows strong conviction.",
    useCase: "Refusing to sell your coins during a 40% market correction.",
    trenchExample: "Diamond hands through this dip, not selling for anything.",
    difficulty: "easy",
    distractors: [
      "Quickly selling when price goes up a little",
      "Trading frequently to lock in small profits",
      "Being scared and selling at any bad news"
    ]
  },
  {
    id: "easy-016",
    term: "Paper Hands",
    category: "Slang",
    definition: "Selling your crypto too early because of fear when the price drops. The opposite of diamond hands.",
    useCase: "Selling your position the moment it goes down 10%.",
    trenchExample: "Paper hands sold at -15%, now it's up 80% fml.",
    difficulty: "easy",
    distractors: [
      "Holding through big price drops",
      "Buying more during market dips",
      "Making calm decisions based on research"
    ]
  },
  {
    id: "easy-017",
    term: "Smart Contract",
    category: "Blockchain",
    definition: "A program stored on the blockchain that runs automatically when conditions are met. It handles agreements without middlemen.",
    useCase: "Using a smart contract to swap tokens automatically on Uniswap.",
    trenchExample: "Interacted with this new smart contract, hope it doesn't have any bugs.",
    difficulty: "easy",
    distractors: [
      "A legal paper document for buying crypto",
      "Software that stores your private keys",
      "A chat bot that gives trading advice"
    ]
  },
  {
    id: "easy-018",
    term: "DEX",
    category: "DeFi",
    definition: "A decentralized exchange where you can trade crypto directly from your wallet without signing up.",
    useCase: "Swapping ETH for another token on Uniswap using your wallet.",
    trenchExample: "Just did a big swap on DEX, no KYC needed.",
    difficulty: "easy",
    distractors: [
      "A traditional stock market for companies",
      "A company that holds your crypto for you",
      "An app for checking prices only"
    ]
  },
  {
    id: "easy-019",
    term: "CEX",
    category: "Exchange",
    definition: "A centralized exchange like Binance or Coinbase where you create an account to buy and sell crypto.",
    useCase: "Depositing fiat money to Binance to buy Bitcoin easily.",
    trenchExample: "Moved my coins off CEX to my own wallet for safety.",
    difficulty: "easy",
    distractors: [
      "A fully decentralized trading platform",
      "A place where only NFTs are traded",
      "Software that runs on your phone only"
    ]
  },
  {
    id: "easy-020",
    term: "Bull Market",
    category: "Market",
    definition: "A time when crypto prices are generally going up and the mood is positive. People are buying and making profits.",
    useCase: "Making good returns on most of your coins during 2021.",
    trenchExample: "Bull market vibes are back, everything is pumping.",
    difficulty: "easy",
    distractors: [
      "When prices keep falling for months",
      "A quiet period with little price movement",
      "The time right after a big market crash"
    ]
  },
  {
    id: "easy-021",
    term: "Bear Market",
    category: "Market",
    definition: "A time when crypto prices are mostly falling and many people feel negative. It can last for months.",
    useCase: "Watching most of your portfolio lose value throughout 2022.",
    trenchExample: "This bear market is brutal but great time to accumulate.",
    difficulty: "easy",
    distractors: [
      "A strong period of price increases",
      "When the market is very stable",
      "Short term daily price fluctuations"
    ]
  },
  {
    id: "easy-022",
    term: "ATH",
    category: "Market",
    definition: "All Time High. The highest price a coin has ever reached in its history.",
    useCase: "Bitcoin breaking its previous highest price from 2021.",
    trenchExample: "We just hit new ATH, celebrate frens.",
    difficulty: "easy",
    distractors: [
      "The lowest price ever recorded",
      "The average price over the last month",
      "The price you personally bought at"
    ]
  },
  {
    id: "easy-023",
    term: "Ape",
    category: "Slang",
    definition: "Buying a coin quickly and emotionally without much research, often following hype.",
    useCase: "Seeing a trending memecoin and buying it instantly.",
    trenchExample: "Aped hard into this new launch, let's see what happens.",
    difficulty: "easy",
    distractors: [
      "Carefully researching before investing",
      "Selling coins at the perfect time",
      "Holding coins for many years"
    ]
  },
  {
    id: "easy-024",
    term: "Rekt",
    category: "Slang",
    definition: "Getting wrecked financially by bad trades or market moves. Your portfolio takes heavy losses.",
    useCase: "Buying at the top right before a big crash.",
    trenchExample: "Got absolutely rekt on that leverage trade.",
    difficulty: "easy",
    distractors: [
      "Making huge profits on a trade",
      "Recovering all your losses quickly",
      "Having a very safe and stable portfolio"
    ]
  },
  {
    id: "easy-025",
    term: "DYOR",
    category: "Slang",
    definition: "Do Your Own Research. A reminder to check everything yourself before investing.",
    useCase: "Seeing a shilled project and looking into it before buying.",
    trenchExample: "Always DYOR before aping, don't just listen to CT.",
    difficulty: "easy",
    distractors: [
      "Following influencer advice blindly",
      "Buying whatever your friends recommend",
      "Investing based on hype only"
    ]
  },
  {
    id: "easy-026",
    term: "GM",
    category: "Slang",
    definition: "Good Morning. A friendly greeting used every day in crypto communities.",
    useCase: "Posting GM in Discord or Twitter to start the day with the community.",
    trenchExample: "GM frens, hope you had a green day yesterday.",
    difficulty: "easy",
    distractors: [
      "A signal that a coin is about to pump",
      "A code for selling your positions",
      "An abbreviation for a trading strategy"
    ]
  },
  {
    id: "easy-027",
    term: "LFG",
    category: "Slang",
    definition: "Let's Fucking Go. Used to show excitement and hype for something in crypto.",
    useCase: "When a big announcement drops or price starts pumping.",
    trenchExample: "New partnership just announced, LFG!!!",
    difficulty: "easy",
    distractors: [
      "A warning to sell immediately",
      "A calm approach to investing",
      "Code for taking profits"
    ]
  },
  {
    id: "easy-028",
    term: "Whale",
    category: "Market",
    definition: "A person or entity that owns a very large amount of a cryptocurrency.",
    useCase: "Watching a whale wallet move millions of dollars worth of tokens.",
    trenchExample: "Whale just bought 500 BTC, bullish signal.",
    difficulty: "easy",
    distractors: [
      "A very small investor with tiny bags",
      "A new user who just started trading",
      "Someone who sells at every small profit"
    ]
  },
  {
    id: "easy-029",
    term: "Degen",
    category: "Slang",
    definition: "A risky trader who goes all in on high risk plays like memecoins and leverage.",
    useCase: "Gambling your portfolio on a new token launch with huge potential upside.",
    trenchExample: "Full degen mode activated on this 100x gamble.",
    difficulty: "easy",
    distractors: [
      "A very conservative safe investor",
      "Someone who only buys Bitcoin",
      "A professional financial advisor"
    ]
  },
  {
    id: "easy-030",
    term: "Alpha",
    category: "Slang",
    definition: "Early information or signals about projects before they become public knowledge.",
    useCase: "Getting info about a new project from a private group before the announcement.",
    trenchExample: "Got some alpha on this upcoming launch, don't sleep on it.",
    difficulty: "easy",
    distractors: [
      "Public news everyone already knows",
      "Old outdated information",
      "Negative rumors about a project"
    ]
  },
  {
    id: "easy-031",
    term: "Memecoin",
    category: "Slang",
    definition: "A cryptocurrency based on an internet meme or joke. It usually has high risk but can pump very fast.",
    useCase: "Buying a dog-themed coin because the community memes are funny.",
    trenchExample: "This new memecoin with the cat picture is actually sending, aped in.",
    difficulty: "easy",
    distractors: [
      "A serious project with real technology",
      "A stablecoin backed by dollars",
      "A coin used only for payments"
    ]
  },
  {
    id: "easy-032",
    term: "Bridge",
    category: "Layer2",
    definition: "A tool that lets you move your crypto from one blockchain to another. It connects different networks.",
    useCase: "Moving ETH from Ethereum mainnet to Arbitrum to pay lower fees.",
    trenchExample: "Bridged my funds to Base, fees are actually cheap now.",
    difficulty: "easy",
    distractors: [
      "A wallet that holds multiple coins",
      "A trading pair on an exchange",
      "A type of NFT collection"
    ]
  },
  {
    id: "easy-033",
    term: "Yield",
    category: "DeFi",
    definition: "The earnings you get from lending or providing liquidity in DeFi. It's like interest on your crypto.",
    useCase: "Earning 5-10% APY by staking your tokens in a liquidity pool.",
    trenchExample: "My stablecoins yielding 12% this week, DeFi eating good.",
    difficulty: "easy",
    distractors: [
      "The price increase of a coin",
      "A fee you pay when trading",
      "Free tokens from an airdrop"
    ]
  },
  {
    id: "easy-034",
    term: "Staking",
    category: "DeFi",
    definition: "Locking up your crypto to help secure a blockchain and earn rewards in return.",
    useCase: "Staking ETH on a platform to earn more ETH as rewards.",
    trenchExample: "Staking my SOL for 7% APY, passive income fr.",
    difficulty: "easy",
    distractors: [
      "Buying coins quickly during a pump",
      "Selling all your coins at once",
      "Storing coins in a cold wallet"
    ]
  },
  {
    id: "easy-035",
    term: "DAO",
    category: "Governance",
    definition: "A group that runs like a company but uses blockchain voting instead of bosses. Members vote with tokens.",
    useCase: "Voting on a proposal in a DAO to decide how to spend the treasury.",
    trenchExample: "Voted yes on the new proposal in the DAO, let's build.",
    difficulty: "easy",
    distractors: [
      "A type of decentralized exchange",
      "A wallet for storing NFTs",
      "A fast blockchain network"
    ]
  },
  {
    id: "easy-036",
    term: "Whitelist",
    category: "NFT",
    definition: "A special list that lets approved people buy an NFT early before the public sale.",
    useCase: "Getting on a project whitelist and minting an NFT cheaper than others.",
    trenchExample: "Made the whitelist for this PFP drop, minting for 0.02 ETH.",
    difficulty: "easy",
    distractors: [
      "A list of banned users",
      "A price chart for NFTs",
      "A group chat for traders"
    ]
  },
  {
    id: "easy-037",
    term: "Floor Price",
    category: "NFT",
    definition: "The lowest price an NFT in a collection is currently selling for.",
    useCase: "Checking the floor price before buying into a new collection.",
    trenchExample: "Floor price just went up 50%, this collection is cooking.",
    difficulty: "easy",
    distractors: [
      "The highest price ever paid",
      "The average price of all NFTs",
      "The creator's personal price"
    ]
  },
  {
    id: "easy-038",
    term: "PFP",
    category: "NFT",
    definition: "Profile Picture. An NFT used as your avatar on social media.",
    useCase: "Setting your new BAYC NFT as your Twitter profile picture.",
    trenchExample: "New PFP just dropped, flexing on the timeline.",
    difficulty: "easy",
    distractors: [
      "A type of cryptocurrency token",
      "A trading strategy",
      "A blockchain network"
    ]
  },
  {
    id: "easy-039",
    term: "Bitcoin",
    category: "Blockchain",
    definition: "The first and biggest cryptocurrency. People call it digital gold.",
    useCase: "Buying Bitcoin as a long term store of value.",
    trenchExample: "Stacking more BTC, never selling my sats.",
    difficulty: "easy",
    distractors: [
      "A company that makes hardware wallets",
      "A type of NFT collection",
      "A fast payment token"
    ]
  },
  {
    id: "easy-040",
    term: "Ethereum",
    category: "Blockchain",
    definition: "The blockchain where most smart contracts and DeFi apps run. It introduced programmable money.",
    useCase: "Using Ethereum to interact with decentralized apps and mint NFTs.",
    trenchExample: "Paying high gas on Ethereum again but worth it for the ecosystem.",
    difficulty: "easy",
    distractors: [
      "A stablecoin pegged to the dollar",
      "A centralized exchange",
      "A hardware wallet brand"
    ]
  },
  {
    id: "easy-041",
    term: "Solana",
    category: "Blockchain",
    definition: "A fast and cheap blockchain known for quick transactions and low fees.",
    useCase: "Trading memecoins quickly on Solana because fees are almost nothing.",
    trenchExample: "Moved to Solana, my transactions finally go through under a second.",
    difficulty: "easy",
    distractors: [
      "A type of NFT marketplace",
      "A lending protocol",
      "A stablecoin"
    ]
  },
  {
    id: "easy-042",
    term: "Base",
    category: "Layer2",
    definition: "A Layer 2 blockchain built by Coinbase. It offers low fees and easy onboarding.",
    useCase: "Bridging funds to Base to use cheap DeFi apps.",
    trenchExample: "Base season is here, fees so low I'm degening again.",
    difficulty: "easy",
    distractors: [
      "A new memecoin",
      "A hardware wallet",
      "A type of stablecoin"
    ]
  },
  {
    id: "easy-043",
    term: "Slippage",
    category: "DeFi",
    definition: "The difference between the price you expect and the price you actually get when swapping tokens.",
    useCase: "Setting slippage tolerance higher during a volatile memecoin trade.",
    trenchExample: "Too much slippage on that swap, lost 8% instantly.",
    difficulty: "easy",
    distractors: [
      "A type of gas fee",
      "The reward from staking",
      "A phishing scam"
    ]
  },
  {
    id: "easy-044",
    term: "Impermanent Loss",
    category: "DeFi",
    definition: "When providing liquidity to a pool causes you to end up with less value than if you just held the tokens.",
    useCase: "Checking your liquidity position and seeing impermanent loss after price moved a lot.",
    trenchExample: "Impermanent loss hitting hard but still earning good fees.",
    difficulty: "easy",
    distractors: [
      "A big profit from trading",
      "A temporary network outage",
      "A type of high yield"
    ]
  },
  {
    id: "easy-045",
    term: "Mainnet",
    category: "Blockchain",
    definition: "The live version of a blockchain where real money transactions happen.",
    useCase: "Moving from testnet to mainnet when a project launches.",
    trenchExample: "Project finally on mainnet, time to ape.",
    difficulty: "easy",
    distractors: [
      "A test version of the network",
      "A private blockchain",
      "A type of wallet"
    ]
  },
  {
    id: "easy-046",
    term: "Testnet",
    category: "Blockchain",
    definition: "A practice version of a blockchain that uses fake money for testing.",
    useCase: "Trying a new dApp on testnet before using real funds.",
    trenchExample: "Faucet gave me testnet ETH, playing around safely.",
    difficulty: "easy",
    distractors: [
      "The real money network",
      "A security test tool",
      "A trading competition"
    ]
  },
  {
    id: "easy-047",
    term: "Cold Wallet",
    category: "Security",
    definition: "A wallet that stays offline for maximum safety. It keeps your keys away from the internet.",
    useCase: "Moving large amounts to a cold wallet for long term storage.",
    trenchExample: "Transferred my big bag to cold storage, sleeping better now.",
    difficulty: "easy",
    distractors: [
      "A wallet connected to the internet",
      "A software wallet on your phone",
      "An exchange account"
    ]
  },
  {
    id: "easy-048",
    term: "Hot Wallet",
    category: "Security",
    definition: "A wallet connected to the internet for everyday use. It's convenient but less secure.",
    useCase: "Keeping small amounts in a hot wallet for daily DeFi interactions.",
    trenchExample: "Only keep what you need in hot wallet, rest in cold.",
    difficulty: "easy",
    distractors: [
      "An offline secure wallet",
      "A hardware device",
      "A paper backup"
    ]
  },
  {
    id: "easy-049",
    term: "Phishing",
    category: "Security",
    definition: "A scam where fake websites or messages trick you into giving away your seed phrase or keys.",
    useCase: "Receiving a suspicious email claiming your wallet needs verification.",
    trenchExample: "Almost clicked a phishing link today, stay safe frens.",
    difficulty: "easy",
    distractors: [
      "A way to earn free crypto",
      "A legitimate support service",
      "A community giveaway"
    ]
  },
  {
    id: "easy-050",
    term: "Market Cap",
    category: "Market",
    definition: "The total value of all coins in circulation. It shows how big a cryptocurrency is.",
    useCase: "Comparing Bitcoin and smaller coins by looking at their market caps.",
    trenchExample: "This coin has tiny market cap, huge room to run.",
    difficulty: "easy",
    distractors: [
      "The price of one single coin",
      "The number of coins available",
      "The daily trading volume"
    ]
  },
    {
    id: "easy-051",
    term: "Liquidity Pool",
    category: "DeFi",
    definition: "A big collection of tokens locked in a smart contract that lets people trade without a traditional buyer and seller.",
    useCase: "Adding your tokens to a pool on Uniswap so others can swap against them and you earn fees.",
    trenchExample: "Just added 2 ETH + 3k USDC to the pool, collecting fees while I sleep.",
    difficulty: "easy",
    distractors: [
      "A wallet that holds only one type of coin",
      "A place where new tokens are created",
      "A chart showing daily trading activity"
    ]
  },
  {
    id: "easy-052",
    term: "APY",
    category: "DeFi",
    definition: "Annual Percentage Yield. The yearly return you can expect from staking or lending your crypto.",
    useCase: "Choosing a lending pool offering 12% APY instead of one with only 4%.",
    trenchExample: "This vault showing 28% APY, hope it lasts longer than last week.",
    difficulty: "easy",
    distractors: [
      "The current price of a token",
      "The total amount of coins in circulation",
      "A one-time bonus from an airdrop"
    ]
  },
  {
    id: "easy-053",
    term: "Lending",
    category: "DeFi",
    definition: "Giving your crypto to a platform so others can borrow it and you earn interest.",
    useCase: "Supplying USDC on Aave to earn yield while keeping ownership of your coins.",
    trenchExample: "Lending my stables again, free money while I HODL the rest.",
    difficulty: "easy",
    distractors: [
      "Selling your crypto for cash",
      "Locking coins to help the network",
      "Buying more of the same token"
    ]
  },
  {
    id: "easy-054",
    term: "Public Key",
    category: "Security",
    definition: "Your wallet address that people can see and send crypto to. It's safe to share publicly.",
    useCase: "Copying your public key to receive payment from a friend.",
    trenchExample: "Send to my public key, not the private one obviously.",
    difficulty: "easy",
    distractors: [
      "The secret code that controls your wallet",
      "A list of recovery words",
      "The password for your exchange"
    ]
  },
  {
    id: "easy-055",
    term: "Address",
    category: "Blockchain",
    definition: "A unique string of letters and numbers where crypto is sent and received. Like a bank account number on blockchain.",
    useCase: "Pasting a friend's address to send them some ETH.",
    trenchExample: "Double check the address before sending, lost 0.5 ETH last month to a wrong paste.",
    difficulty: "easy",
    distractors: [
      "The secret key that signs transactions",
      "A recovery phrase for your wallet",
      "The name of a cryptocurrency"
    ]
  },
  {
    id: "easy-056",
    term: "Block Explorer",
    category: "Blockchain",
    definition: "A website where you can search and see every transaction and block on a blockchain.",
    useCase: "Checking Etherscan to see if your transaction went through successfully.",
    trenchExample: "Just looked it up on the block explorer, tx confirmed in 12 seconds.",
    difficulty: "easy",
    distractors: [
      "A tool for creating new wallets",
      "A price charting website",
      "Software that mines new coins"
    ]
  },
  {
    id: "easy-057",
    term: "Confirmation",
    category: "Blockchain",
    definition: "When the network adds your transaction to the blockchain and makes it official.",
    useCase: "Waiting for enough confirmations before considering your transfer complete.",
    trenchExample: "Still waiting for more confirmations, this network is slow today.",
    difficulty: "easy",
    distractors: [
      "A message from the exchange approving your trade",
      "Getting an email receipt for your purchase",
      "When your wallet balance updates"
    ]
  },
  {
    id: "easy-058",
    term: "Borrowing",
    category: "DeFi",
    definition: "Taking a loan using your crypto as collateral without selling it.",
    useCase: "Borrowing USDC against your ETH on Aave so you can keep your Bitcoin for the bull run.",
    trenchExample: "Borrowed against my stack again, leverage without getting liquidated yet.",
    difficulty: "easy",
    distractors: [
      "Lending your crypto to earn interest",
      "Buying crypto with borrowed money from a bank",
      "Locking coins to earn rewards"
    ]
  },
  {
    id: "easy-059",
    term: "Stablecoin",
    category: "Tokenomics",
    definition: "A cryptocurrency designed to keep a steady value, usually pegged to the US dollar.",
    useCase: "Holding USDC to protect your money from crypto price swings.",
    trenchExample: "Moved everything to stablecoins during the crash, waiting for better entries.",
    difficulty: "easy",
    distractors: [
      "A coin that changes price wildly",
      "A token used only for governance",
      "A collectible digital item"
    ]
  },
  {
    id: "easy-060",
    term: "USDC",
    category: "Tokenomics",
    definition: "A popular stablecoin backed by real US dollars and issued by Circle.",
    useCase: "Using USDC to trade on DEXes without worrying about price volatility.",
    trenchExample: "Swapped my profits into USDC, not selling my BTC yet.",
    difficulty: "easy",
    distractors: [
      "A memecoin based on a dog",
      "A Layer 2 blockchain",
      "A hardware wallet brand"
    ]
  },
  {
    id: "easy-061",
    term: "Opensea",
    category: "NFT",
    definition: "The biggest marketplace where people buy and sell NFTs.",
    useCase: "Browsing and buying NFTs from different collections on Opensea.",
    trenchExample: "Sniped a good one on Opensea for under floor, feels good.",
    difficulty: "easy",
    distractors: [
      "A decentralized exchange for tokens",
      "A wallet app for mobile",
      "A blockchain network"
    ]
  },
  {
    id: "easy-062",
    term: "Uniswap",
    category: "DeFi",
    definition: "A popular decentralized exchange where you can swap tokens directly from your wallet.",
    useCase: "Swapping ETH for a new token using Uniswap.",
    trenchExample: "Did another swap on Uniswap, love the no KYC life.",
    difficulty: "easy",
    distractors: [
      "A centralized crypto exchange",
      "An NFT marketplace",
      "A lending protocol"
    ]
  },
  {
    id: "easy-063",
    term: "Metamask",
    category: "Infrastructure",
    definition: "A popular browser wallet used to connect to Web3 websites and hold crypto.",
    useCase: "Installing Metamask to start using decentralized apps.",
    trenchExample: "Metamask just popped up for the signature, hope it's not a scam.",
    difficulty: "easy",
    distractors: [
      "A hardware wallet device",
      "A centralized exchange",
      "An NFT collection"
    ]
  },
  {
    id: "easy-064",
    term: "Hardware Wallet",
    category: "Security",
    definition: "A physical device like Ledger or Trezor that stores your crypto keys offline.",
    useCase: "Using a hardware wallet to sign large transactions safely.",
    trenchExample: "Finally got my Ledger, big bags going offline now.",
    difficulty: "easy",
    distractors: [
      "A software wallet on your phone",
      "A website for trading crypto",
      "A type of stablecoin"
    ]
  },
  {
    id: "easy-065",
    term: "Ledger",
    category: "Security",
    definition: "A popular hardware wallet brand that keeps your keys offline and secure.",
    useCase: "Setting up a new Ledger Nano to store your Bitcoin safely.",
    trenchExample: "Ledger live just updated, time to move more to cold storage.",
    difficulty: "easy",
    distractors: [
      "A blockchain network",
      "A memecoin project",
      "A decentralized exchange"
    ]
  },
  {
    id: "easy-066",
    term: "KYC",
    category: "Exchange",
    definition: "Know Your Customer. The identity verification process many centralized exchanges require.",
    useCase: "Completing KYC on Coinbase so you can deposit larger amounts.",
    trenchExample: "Hate doing KYC but need it for the CEX bonus.",
    difficulty: "easy",
    distractors: [
      "A way to earn free tokens",
      "A type of blockchain transaction",
      "A community voting system"
    ]
  },
  {
    id: "easy-067",
    term: "Layer 2",
    category: "Layer2",
    definition: "A faster and cheaper network built on top of Ethereum to reduce fees and speed up transactions.",
    useCase: "Moving to Arbitrum or Base to avoid high Ethereum gas fees.",
    trenchExample: "Everything on Layer 2 now, mainnet fees are criminal.",
    difficulty: "easy",
    distractors: [
      "A new version of Bitcoin",
      "A type of NFT",
      "A centralized exchange feature"
    ]
  },
  {
    id: "easy-068",
    term: "Arbitrum",
    category: "Layer2",
    definition: "A popular Layer 2 solution for Ethereum that offers lower fees and faster transactions.",
    useCase: "Bridging assets to Arbitrum to use DeFi apps cheaply.",
    trenchExample: "Arbitrum fees so low I can finally degen small amounts.",
    difficulty: "easy",
    distractors: [
      "A new memecoin",
      "A hardware wallet",
      "A stablecoin"
    ]
  },
  {
    id: "easy-069",
    term: "Optimism",
    category: "Layer2",
    definition: "Another Layer 2 blockchain for Ethereum focused on fast and affordable transactions.",
    useCase: "Using Optimism for cheaper NFT mints and token swaps.",
    trenchExample: "Bridged to Optimism, finally escaping Ethereum gas prices.",
    difficulty: "easy",
    distractors: [
      "A positive market feeling",
      "A type of airdrop",
      "A governance token"
    ]
  },
  {
    id: "easy-070",
    term: "Polygon",
    category: "Layer2",
    definition: "A Layer 2 scaling solution for Ethereum that makes transactions fast and cheap.",
    useCase: "Using Polygon for everyday DeFi and NFT activity.",
    trenchExample: "Polygon still the cheapest for small trades, love it.",
    difficulty: "easy",
    distractors: [
      "A type of NFT collection",
      "A centralized exchange",
      "A hardware device"
    ]
  },
  {
    id: "easy-071",
    term: "Burn",
    category: "Tokenomics",
    definition: "Permanently removing tokens from circulation to reduce supply and potentially increase value.",
    useCase: "Watching a project burn a portion of tokens after a big sale.",
    trenchExample: "They just burned 10% of supply, chart looking bullish.",
    difficulty: "easy",
    distractors: [
      "Creating new tokens",
      "Sending tokens to a friend",
      "Locking tokens for staking"
    ]
  },
  {
    id: "easy-072",
    term: "Mint",
    category: "NFT",
    definition: "Creating a new NFT or token on the blockchain for the first time.",
    useCase: "Minting an NFT from a new collection during launch.",
    trenchExample: "Minted 3 of them, hope the reveal is good.",
    difficulty: "easy",
    distractors: [
      "Selling an NFT",
      "Burning tokens",
      "Swapping one coin for another"
    ]
  },
  {
    id: "easy-073",
    term: "Fork",
    category: "Blockchain",
    definition: "When a blockchain splits into two different versions, usually due to a change in rules.",
    useCase: "Holding both coins after a blockchain fork happened.",
    trenchExample: "Got free coins from the fork, easy money.",
    difficulty: "easy",
    distractors: [
      "A type of wallet backup",
      "A fast transaction method",
      "A community vote"
    ]
  },
  {
    id: "easy-074",
    term: "dApp",
    category: "Development",
    definition: "A decentralized application that runs on blockchain instead of regular servers.",
    useCase: "Using a dApp like Uniswap to trade tokens.",
    trenchExample: "This new dApp is actually useful, finally connected my wallet.",
    difficulty: "easy",
    distractors: [
      "A regular mobile app",
      "A centralized website",
      "A hardware device"
    ]
  },
  {
    id: "easy-075",
    term: "Transaction Hash",
    category: "Blockchain",
    definition: "A unique code that identifies your specific transaction on the blockchain.",
    useCase: "Copying the transaction hash from Etherscan to prove you sent money.",
    trenchExample: "Sent the tx hash to support, still waiting for them.",
    difficulty: "easy",
    distractors: [
      "Your wallet address",
      "Your seed phrase",
      "A block number"
    ]
  },
  {
    id: "easy-076",
    term: "Volume",
    category: "Market",
    definition: "The total amount of a coin traded in a certain period. High volume usually means strong interest.",
    useCase: "Checking if a coin has enough daily volume before buying.",
    trenchExample: "Volume spiking hard, something big is coming.",
    difficulty: "easy",
    distractors: [
      "The current price of the coin",
      "The total supply of the coin",
      "The number of holders"
    ]
  },
  {
    id: "easy-077",
    term: "Correction",
    category: "Market",
    definition: "A moderate drop in price after a period of increase. It's considered healthy for the market.",
    useCase: "Buying more during a 10-15% correction in a bull market.",
    trenchExample: "This correction is healthy, loading up more bags.",
    difficulty: "easy",
    distractors: [
      "A massive market crash",
      "A strong price increase",
      "A sideways movement"
    ]
  },
  {
    id: "easy-078",
    term: "Support",
    category: "Market",
    definition: "A price level where a coin tends to stop falling because many people want to buy.",
    useCase: "Watching if Bitcoin holds support at $60k.",
    trenchExample: "Bounced perfectly off support, bulls are strong.",
    difficulty: "easy",
    distractors: [
      "The highest price level",
      "A place to store your coins",
      "A type of wallet"
    ]
  },
  {
    id: "easy-079",
    term: "Resistance",
    category: "Market",
    definition: "A price level where a coin tends to stop rising because many people want to sell.",
    useCase: "Selling some at resistance to take profits.",
    trenchExample: "Hit resistance again, time to take some profit.",
    difficulty: "easy",
    distractors: [
      "A level where price keeps going up",
      "A community support group",
      "A security feature"
    ]
  },
  {
    id: "easy-080",
    term: "Portfolio",
    category: "Market",
    definition: "The collection of all the crypto assets you own.",
    useCase: "Checking your portfolio value on CoinGecko or a tracking app.",
    trenchExample: "My portfolio finally back in the green after that dip.",
    difficulty: "easy",
    distractors: [
      "A single cryptocurrency",
      "A trading strategy",
      "A type of wallet"
    ]
  },
  {
    id: "easy-081",
    term: "Revoke",
    category: "Security",
    definition: "Removing permission you previously gave to a smart contract or dApp.",
    useCase: "Revoking approvals after using a new DeFi platform for safety.",
    trenchExample: "Revoked all approvals, never trusting random dApps again.",
    difficulty: "easy",
    distractors: [
      "Approving a new transaction",
      "Sending crypto to someone",
      "Creating a new wallet"
    ]
  },
  {
    id: "easy-082",
    term: "Connect Wallet",
    category: "Infrastructure",
    definition: "Linking your crypto wallet to a website so you can use decentralized apps.",
    useCase: "Clicking connect wallet on Uniswap to start trading.",
    trenchExample: "Connected wallet and signed, hope this dApp is legit.",
    difficulty: "easy",
    distractors: [
      "Sending crypto to a new address",
      "Creating a new seed phrase",
      "Buying crypto on an exchange"
    ]
  },
  {
    id: "easy-083",
    term: "Sign Transaction",
    category: "Security",
    definition: "Using your wallet to approve and confirm a blockchain action.",
    useCase: "Signing a transaction in Metamask to complete a swap.",
    trenchExample: "Always check what you're signing, almost got drained.",
    difficulty: "easy",
    distractors: [
      "Writing your seed phrase",
      "Entering your password",
      "Checking transaction history"
    ]
  },
  {
    id: "easy-084",
    term: "On-Chain",
    category: "Blockchain",
    definition: "Anything that happens directly on the blockchain and is publicly visible.",
    useCase: "Doing a swap on-chain instead of through a centralized service.",
    trenchExample: "Everything on-chain now, no more trusting middlemen.",
    difficulty: "easy",
    distractors: [
      "Actions done in a private app",
      "Transactions on a centralized exchange",
      "Data stored on your computer"
    ]
  },
  {
    id: "easy-085",
    term: "Off-Chain",
    category: "Blockchain",
    definition: "Activities that happen outside the main blockchain to make things faster or cheaper.",
    useCase: "Using off-chain solutions for fast NFT trading.",
    trenchExample: "This project does most stuff off-chain, feels faster.",
    difficulty: "easy",
    distractors: [
      "Regular blockchain transactions",
      "Public visible actions",
      "Using a hardware wallet"
    ]
  },
  {
    id: "easy-086",
    term: "Trustless",
    category: "Blockchain",
    definition: "A system where you don't need to trust any person or company because the code and math handle everything.",
    useCase: "Using DeFi because it's trustless instead of giving money to a bank.",
    trenchExample: "Love how trustless this is, code is the law.",
    difficulty: "easy",
    distractors: [
      "A system that requires full trust",
      "A centralized service",
      "A community run project"
    ]
  },
  {
    id: "easy-087",
    term: "Permissionless",
    category: "Blockchain",
    definition: "Anyone in the world can use the network without asking for approval.",
    useCase: "Creating a wallet and sending crypto without filling forms.",
    trenchExample: "This is why crypto is great, fully permissionless.",
    difficulty: "easy",
    distractors: [
      "A system that needs approval",
      "A private network",
      "A KYC required platform"
    ]
  },
  {
    id: "easy-088",
    term: "Decentralized",
    category: "Blockchain",
    definition: "Controlled by many people around the world instead of one company or government.",
    useCase: "Using decentralized apps so no single company can shut them down.",
    trenchExample: "The whole point of crypto is being decentralized.",
    difficulty: "easy",
    distractors: [
      "Controlled by one big company",
      "Run by a government",
      "A traditional banking system"
    ]
  },
  {
    id: "easy-089",
    term: "Ser",
    category: "Slang",
    definition: "Short for sir. A friendly way to address someone in crypto chats.",
    useCase: "Calling someone Ser when asking a question in Discord.",
    trenchExample: "Ser, when is the next airdrop dropping?",
    difficulty: "easy",
    distractors: [
      "A type of token",
      "A market signal",
      "A warning to sell"
    ]
  },
  {
    id: "easy-090",
    term: "Fren",
    category: "Slang",
    definition: "Short for friend. Used warmly in crypto communities.",
    useCase: "Greeting other traders as frens in group chats.",
    trenchExample: "Thanks fren, just saved me from aping that rug.",
    difficulty: "easy",
    distractors: [
      "A type of enemy in trading",
      "A financial term",
      "A blockchain feature"
    ]
  },
  {
    id: "easy-091",
    term: "Based",
    category: "Slang",
    definition: "Something honest, unapologetic, or genuinely good in crypto culture.",
    useCase: "Calling a project based when it delivers real value.",
    trenchExample: "This dev is actually based, delivered on promises.",
    difficulty: "easy",
    distractors: [
      "A boring project",
      "Something scammy",
      "Old outdated tech"
    ]
  },
  {
    id: "easy-092",
    term: "Chad",
    category: "Slang",
    definition: "A confident, successful degen who makes bold moves and wins.",
    useCase: "Being called a Chad after a big successful ape.",
    trenchExample: "Chad move buying the dip, now up 3x.",
    difficulty: "easy",
    distractors: [
      "A scared paper hands trader",
      "A beginner who loses money",
      "Someone who never takes risks"
    ]
  },
  {
    id: "easy-093",
    term: "Shill",
    category: "Slang",
    definition: "Promoting a coin or project enthusiastically, sometimes too much.",
    useCase: "Seeing someone shill a new token in the chat.",
    trenchExample: "Stop shilling your bags here, we all know it's a gamble.",
    difficulty: "easy",
    distractors: [
      "Careful research",
      "Selling at the right time",
      "Quietly holding"
    ]
  },
  {
    id: "easy-094",
    term: "Bag",
    category: "Slang",
    definition: "The crypto assets you are holding in your portfolio.",
    useCase: "Referring to your Bitcoin holdings as your bag.",
    trenchExample: "My bags are heavy but I'm never selling.",
    difficulty: "easy",
    distractors: [
      "A type of scam",
      "A small investment",
      "A trading tool"
    ]
  },
  {
    id: "easy-095",
    term: "Cope",
    category: "Slang",
    definition: "Trying to convince yourself or others that a bad situation is okay.",
    useCase: "Someone coping after their coin crashed hard.",
    trenchExample: "Heavy cope after that rug, just accept it bro.",
    difficulty: "easy",
    distractors: [
      "Celebrating a win",
      "Making smart decisions",
      "Accepting reality calmly"
    ]
  },
  {
    id: "easy-096",
    term: "Few",
    category: "Slang",
    definition: "Understanding something deep that most people don't. Short for 'few understand'.",
    useCase: "Posting 'few' when you see a smart play others miss.",
    trenchExample: "This project is actually early, few.",
    difficulty: "easy",
    distractors: [
      "A large group of people",
      "A common knowledge",
      "Something obvious"
    ]
  },
  {
    id: "easy-097",
    term: "Probably Nothing",
    category: "Slang",
    definition: "Sarcastic way of saying something might be very important.",
    useCase: "Posting about a new partnership with 'probably nothing'.",
    trenchExample: "Big wallet accumulating, probably nothing.",
    difficulty: "easy",
    distractors: [
      "Something definitely important",
      "Obvious bad news",
      "A clear sell signal"
    ]
  },
  {
    id: "easy-098",
    term: "IYKYK",
    category: "Slang",
    definition: "If You Know You Know. Used when something is obvious to insiders.",
    useCase: "Posting a subtle hint about a good project with IYKYK.",
    trenchExample: "New meta just dropped, IYKYK.",
    difficulty: "easy",
    distractors: [
      "Something everyone understands",
      "Public information",
      "A warning for beginners"
    ]
  },
  {
    id: "easy-099",
    term: "Normie",
    category: "Slang",
    definition: "Someone new to crypto who doesn't understand the culture yet.",
    useCase: "Explaining basic terms to a normie friend getting into crypto.",
    trenchExample: "Tried explaining gas fees to my normie friend, gave up.",
    difficulty: "easy",
    distractors: [
      "An experienced degen",
      "A crypto whale",
      "A professional trader"
    ]
  },
  {
    id: "easy-100",
    term: "CT",
    category: "Slang",
    definition: "Crypto Twitter. The active crypto community on Twitter/X.",
    useCase: "Spending time on CT looking for alpha and discussions.",
    trenchExample: "CT is wild today, everyone predicting the next pump.",
    difficulty: "easy",
    distractors: [
      "A blockchain network",
      "A type of wallet",
      "A centralized exchange"
    ]
  },
    {
    id: "easy-101",
    term: "Jeet",
    category: "Slang",
    definition: "Someone who sells their crypto too early or at a loss out of fear.",
    useCase: "Watching someone sell their position right before a big pump and calling them a jeet.",
    trenchExample: "Weak jeet sold at the bottom again, now it's up 4x.",
    difficulty: "easy",
    distractors: [
      "A big whale who buys large amounts",
      "Someone who holds through dips",
      "A professional trader"
    ]
  },
  {
    id: "easy-102",
    term: "GN",
    category: "Slang",
    definition: "Good Night. A friendly way to say goodbye in crypto communities at the end of the day.",
    useCase: "Posting GN in the group chat before going to sleep.",
    trenchExample: "GN frens, wake up to green candles tomorrow.",
    difficulty: "easy",
    distractors: [
      "A signal that the market is crashing",
      "A type of token",
      "A trading strategy"
    ]
  },
  {
    id: "easy-103",
    term: "Wen Moon",
    category: "Slang",
    definition: "A meme way of asking when the price will go extremely high.",
    useCase: "Posting 'wen moon' in a coin's chat while waiting for it to pump.",
    trenchExample: "Wen moon ser? Been holding for 3 months already.",
    difficulty: "easy",
    distractors: [
      "A strategy for timing the market",
      "A new Layer 2 blockchain",
      "A type of stablecoin"
    ]
  },
  {
    id: "easy-104",
    term: "Maxi",
    category: "Slang",
    definition: "A person who strongly believes their favorite coin is the best and everything else is inferior.",
    useCase: "Arguing with a Bitcoin Maxi who doesn't believe in any other projects.",
    trenchExample: "ETH maxi coping again while BTC hits new ATH.",
    difficulty: "easy",
    distractors: [
      "Someone who holds many different coins",
      "A beginner investor",
      "A degen gambler"
    ]
  },
  {
    id: "easy-105",
    term: "Trezor",
    category: "Security",
    definition: "A popular hardware wallet brand that keeps your crypto keys offline.",
    useCase: "Setting up a Trezor to securely store your long-term holdings.",
    trenchExample: "Moved my stack to Trezor, finally feeling safe.",
    difficulty: "easy",
    distractors: [
      "A blockchain network",
      "A memecoin",
      "A decentralized exchange"
    ]
  },
  {
    id: "easy-106",
    term: "Aave",
    category: "DeFi",
    definition: "A popular DeFi platform where you can lend and borrow crypto assets.",
    useCase: "Lending USDC on Aave to earn interest.",
    trenchExample: "Supplied on Aave again, collecting that sweet yield.",
    difficulty: "easy",
    distractors: [
      "A type of NFT marketplace",
      "A centralized exchange",
      "A hardware wallet"
    ]
  },
  {
    id: "easy-107",
    term: "USDT",
    category: "Tokenomics",
    definition: "Tether, a stablecoin that aims to stay worth one US dollar.",
    useCase: "Using USDT to trade on exchanges without exposure to price swings.",
    trenchExample: "Parked profits in USDT waiting for the next dip.",
    difficulty: "easy",
    distractors: [
      "A volatile memecoin",
      "A Layer 2 solution",
      "A governance token"
    ]
  },
  {
    id: "easy-108",
    term: "DAI",
    category: "Tokenomics",
    definition: "A decentralized stablecoin created by the MakerDAO protocol.",
    useCase: "Holding DAI as a stable asset generated from collateral in DeFi.",
    trenchExample: "Swapped into DAI for stability during the bear market.",
    difficulty: "easy",
    distractors: [
      "A centralized stablecoin",
      "A memecoin",
      "An NFT collection"
    ]
  },
  {
    id: "easy-109",
    term: "Trading Pair",
    category: "Exchange",
    definition: "Two cryptocurrencies that can be swapped for each other on an exchange.",
    useCase: "Trading the ETH/USDC pair on Uniswap.",
    trenchExample: "This new trading pair has crazy volume today.",
    difficulty: "easy",
    distractors: [
      "A type of wallet",
      "A security feature",
      "A blockchain network"
    ]
  },
  {
    id: "easy-110",
    term: "Spot Trading",
    category: "Exchange",
    definition: "Buying and selling crypto at the current market price without leverage.",
    useCase: "Doing spot trading on Binance to own actual coins.",
    trenchExample: "Sticking to spot trading only, no more leverage for me.",
    difficulty: "easy",
    distractors: [
      "Using futures with high leverage",
      "Lending crypto for yield",
      "Staking tokens"
    ]
  },
  {
    id: "easy-111",
    term: "Limit Order",
    category: "Exchange",
    definition: "An order to buy or sell at a specific price you choose instead of the current price.",
    useCase: "Setting a limit order to buy Bitcoin if it drops to $58,000.",
    trenchExample: "Placed a limit order at support, hope it fills.",
    difficulty: "easy",
    distractors: [
      "Buying immediately at market price",
      "A type of scam",
      "A wallet feature"
    ]
  },
  {
    id: "easy-112",
    term: "Stop Loss",
    category: "Exchange",
    definition: "An automatic order that sells your crypto if the price drops to a certain level to limit losses.",
    useCase: "Setting a stop loss to protect your position during volatile times.",
    trenchExample: "Thank god I had stop loss, saved me from bigger loss.",
    difficulty: "easy",
    distractors: [
      "A way to guarantee profits",
      "A buy order at higher price",
      "A manual sell button"
    ]
  },
  {
    id: "easy-113",
    term: "Take Profit",
    category: "Exchange",
    definition: "An automatic order that sells your crypto when it reaches a target price to lock in gains.",
    useCase: "Setting take profit at 2x my entry price.",
    trenchExample: "Take profit hit perfectly, sold half my bag.",
    difficulty: "easy",
    distractors: [
      "A strategy to hold forever",
      "A buy order",
      "A type of scam"
    ]
  },
  {
    id: "easy-114",
    term: "Bull Run",
    category: "Market",
    definition: "A long period where crypto prices keep rising strongly.",
    useCase: "Making big gains throughout the 2021 bull run.",
    trenchExample: "Bull run incoming, time to accumulate now.",
    difficulty: "easy",
    distractors: [
      "A market crash",
      "A sideways market",
      "A short price increase"
    ]
  },
  {
    id: "easy-115",
    term: "Crash",
    category: "Market",
    definition: "A sudden and severe drop in crypto prices across the market.",
    useCase: "Watching your portfolio during the 2022 crypto crash.",
    trenchExample: "Survived another crash, buying the blood in the streets.",
    difficulty: "easy",
    distractors: [
      "A strong price increase",
      "A stable market period",
      "A small daily dip"
    ]
  },
  {
    id: "easy-116",
    term: "Accumulation",
    category: "Market",
    definition: "The phase where smart investors quietly buy crypto before a big price move.",
    useCase: "Buying steadily during the bear market accumulation phase.",
    trenchExample: "Accumulation season is the best time to stack.",
    difficulty: "easy",
    distractors: [
      "Selling all your coins",
      "A massive price pump",
      "A community event"
    ]
  },
  {
    id: "easy-117",
    term: "Distribution",
    category: "Market",
    definition: "When large holders sell their crypto after a big price increase.",
    useCase: "Watching for signs of distribution at the top of a bull market.",
    trenchExample: "Looks like whales are distributing, be careful.",
    difficulty: "easy",
    distractors: [
      "Buying phase",
      "A bull market signal",
      "A stable period"
    ]
  },
  {
    id: "easy-118",
    term: "Trend",
    category: "Market",
    definition: "The general direction the price is moving over time.",
    useCase: "Following the current upward trend in a bull market.",
    trenchExample: "Trend is your friend, riding this wave up.",
    difficulty: "easy",
    distractors: [
      "A single price candle",
      "A type of wallet",
      "A security tool"
    ]
  },
  {
    id: "easy-119",
    term: "Hack",
    category: "Security",
    definition: "When attackers steal crypto from a project or user's wallet through technical exploits.",
    useCase: "Reading about a protocol that got hacked and lost millions.",
    trenchExample: "Another protocol got hacked, always revoke approvals.",
    difficulty: "easy",
    distractors: [
      "A big price increase",
      "A successful launch",
      "A community giveaway"
    ]
  },
  {
    id: "easy-120",
    term: "Exploit",
    category: "Security",
    definition: "A bug or weakness in smart contract code that attackers use to steal funds.",
    useCase: "A project getting exploited due to a code vulnerability.",
    trenchExample: "They exploited the contract, funds gone in minutes.",
    difficulty: "easy",
    distractors: [
      "A new feature addition",
      "A successful update",
      "A marketing campaign"
    ]
  },
  {
    id: "easy-121",
    term: "Audit",
    category: "Security",
    definition: "A professional review of smart contract code to find bugs before launch.",
    useCase: "Checking if a new DeFi project has been audited by a reputable firm.",
    trenchExample: "Audit passed by top firm, feeling safer aping in.",
    difficulty: "easy",
    distractors: [
      "A price prediction",
      "A community vote",
      "A type of token"
    ]
  },
  {
    id: "easy-122",
    term: "Multisig",
    category: "Security",
    definition: "A wallet that requires multiple signatures to approve transactions for extra safety.",
    useCase: "Using a multisig wallet for a DAO treasury.",
    trenchExample: "DAO uses multisig, harder for one person to rug.",
    difficulty: "easy",
    distractors: [
      "A single signature wallet",
      "A type of memecoin",
      "A trading tool"
    ]
  },
  {
    id: "easy-123",
    term: "Approval",
    category: "Security",
    definition: "Permission you give to a smart contract to spend your tokens.",
    useCase: "Giving approval to Uniswap so it can swap your tokens.",
    trenchExample: "Gave approval and now revoking it after use.",
    difficulty: "easy",
    distractors: [
      "A buy order",
      "A wallet password",
      "A seed phrase"
    ]
  },
  {
    id: "easy-124",
    term: "Wrapped Token",
    category: "Tokenomics",
    definition: "A version of a cryptocurrency adapted to work on another blockchain.",
    useCase: "Using Wrapped Bitcoin on Ethereum to use it in DeFi.",
    trenchExample: "Bridged and wrapped my ETH, now using it on another chain.",
    difficulty: "easy",
    distractors: [
      "A new original coin",
      "A stablecoin",
      "An NFT"
    ]
  },
  {
    id: "easy-125",
    term: "Proposal",
    category: "Governance",
    definition: "A suggestion for change in a DAO that members vote on.",
    useCase: "Voting on a governance proposal in a DAO.",
    trenchExample: "Voted on the new proposal, hope it passes.",
    difficulty: "easy",
    distractors: [
      "A price prediction",
      "A new token launch",
      "A marketing campaign"
    ]
  },
  {
    id: "easy-126",
    term: "Vote",
    category: "Governance",
    definition: "Using your tokens to support or reject proposals in a DAO.",
    useCase: "Using governance tokens to vote on how the project develops.",
    trenchExample: "Used my tokens to vote yes on the upgrade.",
    difficulty: "easy",
    distractors: [
      "Sending a transaction",
      "Buying more coins",
      "Staking for rewards"
    ]
  },
  {
    id: "easy-127",
    term: "BNB Chain",
    category: "Blockchain",
    definition: "The blockchain created by Binance, known for low fees and fast transactions.",
    useCase: "Using BNB Chain for cheap DeFi activity.",
    trenchExample: "Moved to BNB Chain, fees are actually reasonable here.",
    difficulty: "easy",
    distractors: [
      "A stablecoin",
      "A hardware wallet",
      "An NFT platform"
    ]
  },
  {
    id: "easy-128",
    term: "Avalanche",
    category: "Blockchain",
    definition: "A fast blockchain platform known for quick finality and support for many subnets.",
    useCase: "Trading on Avalanche because transactions are fast and cheap.",
    trenchExample: "Avalanche cooking with these low fees.",
    difficulty: "easy",
    distractors: [
      "A type of stablecoin",
      "A memecoin",
      "A wallet app"
    ]
  },
  {
    id: "easy-129",
    term: "Fantom",
    category: "Blockchain",
    definition: "A high-speed blockchain focused on fast and low-cost transactions.",
    useCase: "Using Fantom for DeFi apps that need quick confirmations.",
    trenchExample: "Fantom transactions confirmed in 1 second, love it.",
    difficulty: "easy",
    distractors: [
      "A Layer 2 on Ethereum",
      "A stablecoin",
      "An NFT collection"
    ]
  },
  {
    id: "easy-130",
    term: "Order Book",
    category: "Exchange",
    definition: "A list showing all buy and sell orders for a trading pair.",
    useCase: "Checking the order book to see support and resistance levels.",
    trenchExample: "Order book looking thin, big move coming soon.",
    difficulty: "easy",
    distractors: [
      "A wallet balance",
      "A blockchain explorer",
      "A community chat"
    ]
  },
  {
    id: "easy-131",
    term: "Market Order",
    category: "Exchange",
    definition: "Buying or selling immediately at the current market price.",
    useCase: "Using market order when you want to buy right away.",
    trenchExample: "Hit market order and got filled instantly.",
    difficulty: "easy",
    distractors: [
      "A delayed order",
      "A limit order at specific price",
      "A staking action"
    ]
  },
  {
    id: "easy-132",
    term: "Liquidity Crisis",
    category: "Market",
    definition: "When there aren't enough buyers or sellers, making it hard to trade without big price moves.",
    useCase: "Seeing prices swing wildly due to low liquidity.",
    trenchExample: "Liquidity dried up, massive wicks everywhere.",
    difficulty: "easy",
    distractors: [
      "A period of high trading volume",
      "A stable price time",
      "A bull market phase"
    ]
  },
  {
    id: "easy-133",
    term: "Depeg",
    category: "Market",
    definition: "When a stablecoin loses its peg and no longer trades at the intended value.",
    useCase: "Watching UST depeg and crash during the Terra collapse.",
    trenchExample: "Stablecoin just depegged, panic in the streets.",
    difficulty: "easy",
    distractors: [
      "A price increase",
      "A successful launch",
      "A new partnership"
    ]
  },
  {
    id: "easy-134",
    term: "Recovery",
    category: "Market",
    definition: "When prices start rising again after a crash or bear market.",
    useCase: "Buying during early recovery signs after a market bottom.",
    trenchExample: "Market showing first signs of recovery, loading bags.",
    difficulty: "easy",
    distractors: [
      "A market crash",
      "A sideways movement",
      "A distribution phase"
    ]
  },
  {
    id: "easy-135",
    term: "Web2",
    category: "Infrastructure",
    definition: "The current version of the internet run by big companies like Google and Facebook.",
    useCase: "Comparing Web2 logins with passwords to Web3 wallet connections.",
    trenchExample: "Tired of Web2, want full ownership in Web3.",
    difficulty: "easy",
    distractors: [
      "The blockchain internet",
      "A type of cryptocurrency",
      "A hardware device"
    ]
  },
  {
    id: "easy-136",
    term: "Finality",
    category: "Blockchain",
    definition: "The point when a transaction becomes permanent and cannot be changed.",
    useCase: "Waiting for transaction finality before considering a transfer complete.",
    trenchExample: "Finality reached, funds safely received.",
    difficulty: "easy",
    distractors: [
      "A pending transaction",
      "A test transaction",
      "A wallet address"
    ]
  },
  {
    id: "easy-137",
    term: "Block Time",
    category: "Blockchain",
    definition: "The average time it takes to create a new block on the blockchain.",
    useCase: "Ethereum having longer block time than Solana.",
    trenchExample: "Block time so fast on this chain, feels instant.",
    difficulty: "easy",
    distractors: [
      "Transaction fee",
      "Wallet sync time",
      "Airdrop waiting time"
    ]
  },
  {
    id: "easy-138",
    term: "Nonce",
    category: "Blockchain",
    definition: "A unique number used once in each transaction to prevent replay attacks.",
    useCase: "Seeing nonce errors when transactions fail in your wallet.",
    trenchExample: "Nonce too low error again, resending transaction.",
    difficulty: "easy",
    distractors: [
      "A type of token",
      "A wallet password",
      "A seed phrase word"
    ]
  },
  {
    id: "easy-139",
    term: "Public Blockchain",
    category: "Blockchain",
    definition: "A blockchain that anyone can read, write to, and verify without permission.",
    useCase: "Using Bitcoin or Ethereum because they are public blockchains.",
    trenchExample: "Love how transparent public blockchains are.",
    difficulty: "easy",
    distractors: [
      "A private company database",
      "A permissioned network",
      "A centralized server"
    ]
  },
  {
    id: "easy-140",
    term: "Blur",
    category: "NFT",
    definition: "A popular NFT marketplace known for fast trading and low fees.",
    useCase: "Trading NFTs quickly on Blur instead of OpenSea.",
    trenchExample: "Sweeping floor on Blur, got some cheap ones.",
    difficulty: "easy",
    distractors: [
      "A type of memecoin",
      "A wallet app",
      "A Layer 2 chain"
    ]
  },
  {
    id: "easy-141",
    term: "Compound",
    category: "DeFi",
    definition: "A DeFi protocol that lets users lend and borrow crypto assets.",
    useCase: "Earning interest by supplying assets to Compound.",
    trenchExample: "Supplying on Compound for that steady yield.",
    difficulty: "easy",
    distractors: [
      "A centralized bank",
      "An NFT project",
      "A hardware wallet"
    ]
  },
  {
    id: "easy-142",
    term: "Royalties",
    category: "NFT",
    definition: "Automatic percentage payments to creators every time their NFT is resold.",
    useCase: "Receiving royalties when someone resells your minted NFT.",
    trenchExample: "Just got paid royalties on my NFT flip, nice passive income.",
    difficulty: "easy",
    distractors: [
      "A one-time minting fee",
      "A trading fee on DEX",
      "A gas fee"
    ]
  },
  {
    id: "easy-143",
    term: "Rarity",
    category: "NFT",
    definition: "How rare and unique a specific trait or NFT is within its collection.",
    useCase: "Checking rarity scores before buying an NFT.",
    trenchExample: "This one has god-tier rarity, worth the price.",
    difficulty: "easy",
    distractors: [
      "The current price",
      "The number of copies",
      "The creator's name"
    ]
  },
  {
    id: "easy-144",
    term: "Reveal",
    category: "NFT",
    definition: "When the actual images of NFTs are shown after minting.",
    useCase: "Waiting anxiously for the reveal of a new NFT collection.",
    trenchExample: "Reveal just happened, my NFTs actually look good.",
    difficulty: "easy",
    distractors: [
      "Minting new NFTs",
      "Selling NFTs",
      "Burning tokens"
    ]
  },
  {
    id: "easy-145",
    term: "Trait",
    category: "NFT",
    definition: "A specific feature or characteristic of an NFT like clothing, background, or accessories.",
    useCase: "Looking for NFTs with rare traits like laser eyes.",
    trenchExample: "Got one with golden trait, this is rare.",
    difficulty: "easy",
    distractors: [
      "A type of coin",
      "A trading pair",
      "A blockchain"
    ]
  },
  {
    id: "easy-146",
    term: "Collection",
    category: "NFT",
    definition: "A group of NFTs released together under the same project or theme.",
    useCase: "Collecting multiple NFTs from the same collection.",
    trenchExample: "Building a full set from this collection.",
    difficulty: "easy",
    distractors: [
      "A single NFT",
      "A wallet",
      "A trading strategy"
    ]
  },
  {
    id: "easy-147",
    term: "Community",
    category: "Governance",
    definition: "The group of people who support, use, and build around a crypto project.",
    useCase: "Joining the Discord to be part of an active community.",
    trenchExample: "This project has the strongest community I've seen.",
    difficulty: "easy",
    distractors: [
      "A type of token",
      "A price chart",
      "A wallet feature"
    ]
  },
  {
    id: "easy-148",
    term: "Token Voting",
    category: "Governance",
    definition: "Voting on proposals using the project's governance tokens.",
    useCase: "Using your tokens to participate in token voting for project decisions.",
    trenchExample: "Participated in token voting today, felt like real ownership.",
    difficulty: "easy",
    distractors: [
      "Sending transactions",
      "Staking for rewards",
      "Trading on DEX"
    ]
  },
  {
    id: "easy-149",
    term: "Bank Run",
    category: "Market",
    definition: "When many people withdraw funds at once from a platform, often causing it to fail.",
    useCase: "Seeing a bank run on a DeFi protocol during panic.",
    trenchExample: "Bank run started, get your funds out quick.",
    difficulty: "easy",
    distractors: [
      "A massive deposit wave",
      "A bull market rally",
      "A stable period"
    ]
  },
  {
    id: "easy-150",
    term: "Pump",
    category: "Market",
    definition: "A fast and significant increase in the price of a cryptocurrency.",
    useCase: "Riding a memecoin pump for quick gains.",
    trenchExample: "This coin pumping hard, don't miss the wave.",
    difficulty: "easy",
    distractors: [
      "A price crash",
      "A slow steady increase",
      "A sideways movement"
    ]
  },
    {
    id: "easy-151",
    term: "Dump",
    category: "Market",
    definition: "A fast and heavy drop in the price of a cryptocurrency.",
    useCase: "Watching a memecoin dump right after you bought the top.",
    trenchExample: "Everyone dumping at once, chart looking bloody.",
    difficulty: "easy",
    distractors: [
      "A strong price increase",
      "A stable market period",
      "A small daily correction"
    ]
  },
  {
    id: "easy-152",
    term: "Coinbase Wallet",
    category: "Infrastructure",
    definition: "A mobile wallet made by Coinbase for storing crypto and connecting to dApps.",
    useCase: "Using Coinbase Wallet to explore new Web3 apps on your phone.",
    trenchExample: "Switched to Coinbase Wallet for easier mobile degenning.",
    difficulty: "easy",
    distractors: [
      "A centralized trading exchange",
      "A hardware wallet device",
      "A Layer 2 blockchain"
    ]
  },
  {
    id: "easy-153",
    term: "Liquidity",
    category: "DeFi",
    definition: "How easily you can buy or sell an asset without causing big price changes.",
    useCase: "Trading on pairs with high liquidity so your orders fill smoothly.",
    trenchExample: "This pair has insane liquidity, no slippage even on big swaps.",
    difficulty: "easy",
    distractors: [
      "The total supply of a coin",
      "A type of gas fee",
      "A security feature"
    ]
  },
  {
    id: "easy-154",
    term: "Node",
    category: "Blockchain",
    definition: "A computer that runs blockchain software and helps keep the network alive.",
    useCase: "Running your own node to verify transactions independently.",
    trenchExample: "Finally synced my own node, no more trusting others.",
    difficulty: "easy",
    distractors: [
      "A type of cryptocurrency",
      "A wallet address",
      "A trading order"
    ]
  },
  {
    id: "easy-155",
    term: "Block",
    category: "Blockchain",
    definition: "A bundle of transactions grouped together and added to the blockchain.",
    useCase: "Waiting for your transaction to be included in the next block.",
    trenchExample: "Transaction landed in block 18492031, confirmed.",
    difficulty: "easy",
    distractors: [
      "A single transaction",
      "A wallet backup",
      "A community chat"
    ]
  },
  {
    id: "easy-156",
    term: "Transaction",
    category: "Blockchain",
    definition: "A record of sending or receiving crypto on the blockchain.",
    useCase: "Sending ETH to a friend as a simple transaction.",
    trenchExample: "Just sent a tx, waiting for it to confirm.",
    difficulty: "easy",
    distractors: [
      "A wallet address",
      "A seed phrase",
      "A price chart"
    ]
  },
  {
    id: "easy-157",
    term: "Gas Limit",
    category: "DeFi",
    definition: "The maximum amount of gas you are willing to spend on a transaction.",
    useCase: "Setting a higher gas limit when a transaction is complex.",
    trenchExample: "Increased gas limit so my swap wouldn't fail.",
    difficulty: "easy",
    distractors: [
      "The total fee you pay",
      "A price target",
      "A staking reward"
    ]
  },
  {
    id: "easy-158",
    term: "PFP",
    category: "NFT",
    definition: "Profile Picture NFT used as your avatar on social media.",
    useCase: "Changing your Twitter profile to a fresh PFP from a new collection.",
    trenchExample: "New PFP just hit, flexing on main.",
    difficulty: "easy",
    distractors: [
      "A type of stablecoin",
      "A trading strategy",
      "A blockchain network"
    ]
  },
  {
    id: "easy-159",
    term: "Floor",
    category: "Slang",
    definition: "Short for floor price — the lowest price of an NFT in a collection.",
    useCase: "Buying NFTs when the floor is low to get in cheap.",
    trenchExample: "Floor is still holding strong, collection not dying.",
    difficulty: "easy",
    distractors: [
      "The highest price",
      "A big crash",
      "A type of wallet"
    ]
  },
  {
    id: "easy-160",
    term: "Based",
    category: "Slang",
    definition: "Something real, honest, or unapologetically good in crypto culture.",
    useCase: "Calling a dev team based when they actually deliver.",
    trenchExample: "This update is actually based, respect.",
    difficulty: "easy",
    distractors: [
      "Something scammy",
      "Old boring tech",
      "A weak project"
    ]
  },
  {
    id: "easy-161",
    term: "Emission",
    category: "Tokenomics",
    definition: "The rate at which new tokens are released or created over time.",
    useCase: "Checking a project's token emission schedule before investing.",
    trenchExample: "High emission rate, lots of selling pressure coming.",
    difficulty: "easy",
    distractors: [
      "A one-time mint",
      "Burning tokens",
      "A trading fee"
    ]
  },
  {
    id: "easy-162",
    term: "Vesting",
    category: "Tokenomics",
    definition: "A schedule that slowly releases locked tokens over time.",
    useCase: "Waiting for team tokens to vest before they can sell.",
    trenchExample: "Team vesting ends next month, watch for dumps.",
    difficulty: "easy",
    distractors: [
      "Instant token unlock",
      "A staking reward",
      "A liquidity pool"
    ]
  },
  {
    id: "easy-163",
    term: "Allocation",
    category: "Tokenomics",
    definition: "The portion of tokens given to different groups like team, investors, or community.",
    useCase: "Checking how much of the supply is allocated to the team.",
    trenchExample: "Team allocation is only 10%, looks fair.",
    difficulty: "easy",
    distractors: [
      "Current market price",
      "Daily trading volume",
      "A gas fee"
    ]
  },
  {
    id: "easy-164",
    term: "Total Supply",
    category: "Tokenomics",
    definition: "The maximum number of coins or tokens that will ever exist.",
    useCase: "Comparing Bitcoin's 21 million total supply to other coins.",
    trenchExample: "Low total supply, this could actually moon.",
    difficulty: "easy",
    distractors: [
      "Current circulating coins",
      "Daily trading volume",
      "Number of holders"
    ]
  },
  {
    id: "easy-165",
    term: "Circulating Supply",
    category: "Market",
    definition: "The number of coins currently available and trading in the market.",
    useCase: "Using circulating supply to calculate real market cap.",
    trenchExample: "High circulating supply already, less room to grow.",
    difficulty: "easy",
    distractors: [
      "Maximum possible coins",
      "Daily trading volume",
      "Number of wallets"
    ]
  },
  {
    id: "easy-166",
    term: "ATL",
    category: "Market",
    definition: "All Time Low. The lowest price a coin has ever reached.",
    useCase: "Buying near ATL during a deep bear market.",
    trenchExample: "Just hit ATL, time to accumulate heavily.",
    difficulty: "easy",
    distractors: [
      "The highest price ever",
      "Yesterday's closing price",
      "Your personal buy price"
    ]
  },
  {
    id: "easy-167",
    term: "Drainer",
    category: "Security",
    definition: "A malicious smart contract that steals your funds when you connect your wallet.",
    useCase: "Avoiding unknown sites to not get hit by a drainer.",
    trenchExample: "Lost 2 ETH to a drainer, always revoke now.",
    difficulty: "easy",
    distractors: [
      "A legitimate DeFi app",
      "A hardware wallet",
      "A community giveaway"
    ]
  },
  {
    id: "easy-168",
    term: "2FA",
    category: "Security",
    definition: "Two Factor Authentication. Extra security that requires a second code to log in.",
    useCase: "Enabling 2FA on your exchange account for better protection.",
    trenchExample: "Turned on 2FA everywhere after seeing so many hacks.",
    difficulty: "easy",
    distractors: [
      "A type of crypto wallet",
      "A recovery phrase",
      "A gas fee setting"
    ]
  },
  {
    id: "easy-169",
    term: "Scam",
    category: "Security",
    definition: "A fraudulent project or offer designed to steal your crypto.",
    useCase: "Spotting obvious scam projects promising 1000x returns.",
    trenchExample: "This giveaway is 100% a scam, don't click.",
    difficulty: "easy",
    distractors: [
      "A legitimate project",
      "A community airdrop",
      "A trusted exchange"
    ]
  },
  {
    id: "easy-170",
    term: "Connect Wallet",
    category: "Infrastructure",
    definition: "Linking your crypto wallet to a dApp so you can interact with it.",
    useCase: "Clicking connect wallet on a new DeFi site.",
    trenchExample: "Connected wallet and signed, praying it's not a drainer.",
    difficulty: "easy",
    distractors: [
      "Sending crypto to someone",
      "Creating a new wallet",
      "Buying on a CEX"
    ]
  },
  {
    id: "easy-171",
    term: "Sign Transaction",
    category: "Security",
    definition: "Approving an action in your wallet by signing with your keys.",
    useCase: "Signing a transaction to complete a token swap.",
    trenchExample: "Always read what you're signing, saved me last week.",
    difficulty: "easy",
    distractors: [
      "Typing your seed phrase",
      "Entering a password",
      "Checking balance"
    ]
  },
  {
    id: "easy-172",
    term: "Permissionless",
    category: "Blockchain",
    definition: "A system where anyone can participate without needing approval.",
    useCase: "Creating a wallet and using crypto without asking permission.",
    trenchExample: "This is why we love permissionless networks.",
    difficulty: "easy",
    distractors: [
      "A KYC required platform",
      "A private company service",
      "A government controlled chain"
    ]
  },
  {
    id: "easy-173",
    term: "Trustless",
    category: "Blockchain",
    definition: "You don't need to trust any person or company — the code guarantees the rules.",
    useCase: "Using DeFi because it's trustless instead of a bank.",
    trenchExample: "Trustless is the only way, no more banks.",
    difficulty: "easy",
    distractors: [
      "A system that requires trust",
      "A centralized exchange",
      "A company database"
    ]
  },
  {
    id: "easy-174",
    term: "On-Chain",
    category: "Blockchain",
    definition: "Data or actions that are recorded directly on the blockchain.",
    useCase: "Making sure your trade is fully on-chain for transparency.",
    trenchExample: "Everything on-chain, fully transparent.",
    difficulty: "easy",
    distractors: [
      "Actions done off the blockchain",
      "Private company records",
      "Email confirmations"
    ]
  },
  {
    id: "easy-175",
    term: "Off-Chain",
    category: "Blockchain",
    definition: "Actions or data handled outside the main blockchain for speed or cost.",
    useCase: "Using off-chain order books for faster trading.",
    trenchExample: "This project does matching off-chain, feels smoother.",
    difficulty: "easy",
    distractors: [
      "Regular blockchain actions",
      "Public visible data",
      "Wallet transactions"
    ]
  },
  {
    id: "easy-176",
    term: "Decentralized",
    category: "Blockchain",
    definition: "Spread across many computers worldwide instead of controlled by one entity.",
    useCase: "Preferring decentralized apps that can't be easily shut down.",
    trenchExample: "The whole point is staying decentralized.",
    difficulty: "easy",
    distractors: [
      "Run by one company",
      "Controlled by a government",
      "A traditional bank"
    ]
  },
  {
    id: "easy-177",
    term: "Public Key",
    category: "Security",
    definition: "Your shareable wallet address that others can send crypto to.",
    useCase: "Sharing your public key to receive payments.",
    trenchExample: "Send it to my public key, I'll confirm.",
    difficulty: "easy",
    distractors: [
      "Your secret private key",
      "Your seed phrase",
      "Your exchange password"
    ]
  },
  {
    id: "easy-178",
    term: "Private Key",
    category: "Security",
    definition: "The secret code that lets you control and spend your crypto.",
    useCase: "Never sharing your private key with anyone online.",
    trenchExample: "If they ask for private key it's a scam.",
    difficulty: "easy",
    distractors: [
      "Your public wallet address",
      "A recovery code",
      "Your login password"
    ]
  },
  {
    id: "easy-179",
    term: "Seed Phrase",
    category: "Security",
    definition: "A list of words that can recover your entire wallet if lost.",
    useCase: "Safely writing down and storing your seed phrase offline.",
    trenchExample: "Backed up my seed phrase in 3 places, never losing this one.",
    difficulty: "easy",
    distractors: [
      "Your daily trading password",
      "A public wallet address",
      "A transaction receipt"
    ]
  },
  {
    id: "easy-180",
    term: "Cold Wallet",
    category: "Security",
    definition: "An offline wallet for maximum security on large holdings.",
    useCase: "Moving big bags to a cold wallet for long-term storage.",
    trenchExample: "Big stack now in cold wallet, can sleep easy.",
    difficulty: "easy",
    distractors: [
      "A hot connected wallet",
      "An exchange account",
      "A mobile app wallet"
    ]
  },
  {
    id: "easy-181",
    term: "Hot Wallet",
    category: "Security",
    definition: "An internet-connected wallet used for daily transactions.",
    useCase: "Keeping small amounts in a hot wallet for easy DeFi use.",
    trenchExample: "Only keep what I'm using in hot wallet.",
    difficulty: "easy",
    distractors: [
      "An offline secure wallet",
      "A paper wallet",
      "A hardware device"
    ]
  },
  {
    id: "easy-182",
    term: "Phishing",
    category: "Security",
    definition: "Fake messages or sites trying to steal your wallet info.",
    useCase: "Spotting phishing emails pretending to be from your wallet provider.",
    trenchExample: "Almost fell for a phishing site today, stay vigilant.",
    difficulty: "easy",
    distractors: [
      "A legitimate support message",
      "A community airdrop",
      "An official announcement"
    ]
  },
  {
    id: "easy-183",
    term: "Revoke",
    category: "Security",
    definition: "Canceling permissions you gave to smart contracts.",
    useCase: "Revoking old approvals after using DeFi platforms.",
    trenchExample: "Revoked everything, feeling clean again.",
    difficulty: "easy",
    distractors: [
      "Giving new permissions",
      "Signing a new tx",
      "Creating a wallet"
    ]
  },
  {
    id: "easy-184",
    term: "Audit",
    category: "Security",
    definition: "A security check done by experts on smart contract code.",
    useCase: "Only using projects that have passed a good audit.",
    trenchExample: "Audit came back clean, safe to ape.",
    difficulty: "easy",
    distractors: [
      "A marketing campaign",
      "A price prediction",
      "A community vote"
    ]
  },
  {
    id: "easy-185",
    term: "Multisig",
    category: "Security",
    definition: "A wallet needing multiple people to approve transactions.",
    useCase: "DAO treasury using multisig for extra safety.",
    trenchExample: "Multisig saved the treasury from a rogue member.",
    difficulty: "easy",
    distractors: [
      "Single signature wallet",
      "A hot wallet",
      "A trading bot"
    ]
  },
  {
    id: "easy-186",
    term: "Hack",
    category: "Security",
    definition: "When attackers steal funds from a project or smart contract.",
    useCase: "Reading about the latest protocol hack in the news.",
    trenchExample: "Another hack, always check audits first.",
    difficulty: "easy",
    distractors: [
      "A successful launch",
      "A big airdrop",
      "A price pump"
    ]
  },
  {
    id: "easy-187",
    term: "Exploit",
    category: "Security",
    definition: "Using a bug in code to steal money or break rules.",
    useCase: "A project losing funds due to a smart contract exploit.",
    trenchExample: "They exploited a flash loan, funds gone.",
    difficulty: "easy",
    distractors: [
      "A new feature",
      "A normal update",
      "A marketing event"
    ]
  },
  {
    id: "easy-188",
    term: "Wallet",
    category: "Security",
    definition: "Software or device used to store and manage your crypto.",
    useCase: "Downloading a wallet to start your crypto journey.",
    trenchExample: "New wallet set up, time to receive my first sats.",
    difficulty: "easy",
    distractors: [
      "A physical metal coin",
      "A bank account",
      "A trading bot"
    ]
  },
  {
    id: "easy-189",
    term: "Address",
    category: "Blockchain",
    definition: "Your unique location on the blockchain for receiving crypto.",
    useCase: "Copying your address to receive payment.",
    trenchExample: "Sent to the wrong address last time, learned my lesson.",
    difficulty: "easy",
    distractors: [
      "Your private key",
      "Your seed phrase",
      "A block number"
    ]
  },
  {
    id: "easy-190",
    term: "Block Explorer",
    category: "Blockchain",
    definition: "A website to search and view all blockchain activity.",
    useCase: "Using Etherscan to track your pending transaction.",
    trenchExample: "Checked block explorer, tx finally confirmed.",
    difficulty: "easy",
    distractors: [
      "A price tracking app",
      "A wallet app",
      "A trading platform"
    ]
  },
  {
    id: "easy-191",
    term: "Confirmation",
    category: "Blockchain",
    definition: "When the network officially accepts your transaction.",
    useCase: "Waiting for multiple confirmations on a large transfer.",
    trenchExample: "Need 12 confirmations before I relax.",
    difficulty: "easy",
    distractors: [
      "An email receipt",
      "A wallet balance update",
      "A trade execution"
    ]
  },
  {
    id: "easy-192",
    term: "Mainnet",
    category: "Blockchain",
    definition: "The real, live blockchain where actual money is used.",
    useCase: "Moving from testnet to mainnet after testing.",
    trenchExample: "Project launched on mainnet, let's go.",
    difficulty: "easy",
    distractors: [
      "A test network",
      "A private chain",
      "A simulation"
    ]
  },
  {
    id: "easy-193",
    term: "Testnet",
    category: "Blockchain",
    definition: "A testing version of the blockchain using fake money.",
    useCase: "Trying a new dApp safely on testnet first.",
    trenchExample: "Got testnet tokens from the faucet, playing around.",
    difficulty: "easy",
    distractors: [
      "The real money network",
      "A security audit",
      "A trading competition"
    ]
  },
  {
    id: "easy-194",
    term: "Layer 2",
    category: "Layer2",
    definition: "Technology built on top of Ethereum to make it faster and cheaper.",
    useCase: "Moving assets to Layer 2 for low-fee trading.",
    trenchExample: "Staying on Layer 2, mainnet is too expensive.",
    difficulty: "easy",
    distractors: [
      "A new coin",
      "A hardware wallet",
      "A stablecoin"
    ]
  },
  {
    id: "easy-195",
    term: "Bridge",
    category: "Layer2",
    definition: "A tool that moves your crypto between different blockchains.",
    useCase: "Using a bridge to move funds from Ethereum to Arbitrum.",
    trenchExample: "Bridged over, fees were reasonable today.",
    difficulty: "easy",
    distractors: [
      "A wallet app",
      "A trading pair",
      "An NFT marketplace"
    ]
  },
  {
    id: "easy-196",
    term: "Arbitrum",
    category: "Layer2",
    definition: "A popular Layer 2 network for Ethereum with low fees.",
    useCase: "Trading and using dApps on Arbitrum to save on gas.",
    trenchExample: "Arbitrum is my main chain now.",
    difficulty: "easy",
    distractors: [
      "A memecoin",
      "A CEX",
      "A hardware wallet"
    ]
  },
  {
    id: "easy-197",
    term: "Optimism",
    category: "Layer2",
    definition: "A Layer 2 scaling solution for Ethereum.",
    useCase: "Using Optimism for cheaper NFT minting.",
    trenchExample: "Optimism fees are actually usable.",
    difficulty: "easy",
    distractors: [
      "A positive market sentiment",
      "A token name",
      "A governance vote"
    ]
  },
  {
    id: "easy-198",
    term: "Base",
    category: "Layer2",
    definition: "Coinbase's Layer 2 blockchain designed for easy use.",
    useCase: "Bridging to Base for fun low-fee degen plays.",
    trenchExample: "Base summer is here, everything is cheap.",
    difficulty: "easy",
    distractors: [
      "A new stablecoin",
      "A wallet brand",
      "A memecoin"
    ]
  },
  {
    id: "easy-199",
    term: "Polygon",
    category: "Layer2",
    definition: "A popular Layer 2 for Ethereum known for speed and low cost.",
    useCase: "Using Polygon for everyday NFT and DeFi activity.",
    trenchExample: "Still using Polygon for small transactions.",
    difficulty: "easy",
    distractors: [
      "A Layer 1 blockchain",
      "A CEX feature",
      "A hardware device"
    ]
  },
  {
    id: "easy-200",
    term: "Solana",
    category: "Blockchain",
    definition: "A high-speed blockchain famous for very low fees and fast transactions.",
    useCase: "Trading memecoins on Solana because everything is instant.",
    trenchExample: "Solana just doesn't stop, transactions flying.",
    difficulty: "easy",
    distractors: [
      "A stablecoin",
      "An NFT collection",
      "A wallet app"
    ]
  },
    {
    id: "easy-201",
    term: "Bitcoin",
    category: "Blockchain",
    definition: "The original cryptocurrency created by Satoshi Nakamoto. Many see it as digital gold.",
    useCase: "Buying Bitcoin as a long-term store of value during dips.",
    trenchExample: "Just stacked more BTC, never selling my sats.",
    difficulty: "easy",
    distractors: [
      "A company that makes wallets",
      "A type of NFT",
      "A fast payment token only"
    ]
  },
  {
    id: "easy-202",
    term: "Ethereum",
    category: "Blockchain",
    definition: "The blockchain that made smart contracts popular. Most DeFi and NFTs run on it.",
    useCase: "Using Ethereum to mint NFTs and interact with dApps.",
    trenchExample: "Gas on Ethereum killing me but the ecosystem is worth it.",
    difficulty: "easy",
    distractors: [
      "A stablecoin",
      "A centralized exchange",
      "A hardware wallet"
    ]
  },
  {
    id: "easy-203",
    term: "Yield",
    category: "DeFi",
    definition: "The profit you earn from lending or providing liquidity in DeFi.",
    useCase: "Earning yield by supplying stablecoins to a lending pool.",
    trenchExample: "My USDC yielding 11% this week, DeFi eating.",
    difficulty: "easy",
    distractors: [
      "A sudden price pump",
      "A gas fee refund",
      "Free airdrop tokens"
    ]
  },
  {
    id: "easy-204",
    term: "Staking",
    category: "DeFi",
    definition: "Locking your coins to help secure a network and earn rewards.",
    useCase: "Staking SOL on Solana to earn extra tokens.",
    trenchExample: "Staking my ETH, getting more while I HODL.",
    difficulty: "easy",
    distractors: [
      "Quickly selling during pumps",
      "Buying more coins",
      "Storing in cold wallet"
    ]
  },
  {
    id: "easy-205",
    term: "DAO",
    category: "Governance",
    definition: "A community-run organization that makes decisions through token voting.",
    useCase: "Joining a DAO and voting on how to use the treasury.",
    trenchExample: "Voted in the DAO today, feels like real ownership.",
    difficulty: "easy",
    distractors: [
      "A decentralized exchange",
      "A wallet app",
      "A Layer 2 chain"
    ]
  },
  {
    id: "easy-206",
    term: "Whitelist",
    category: "NFT",
    definition: "A special early access list for minting NFTs before the public sale.",
    useCase: "Getting on the whitelist and minting cheaper than everyone else.",
    trenchExample: "Made whitelist, minting for 0.03 ETH only.",
    difficulty: "easy",
    distractors: [
      "A banned user list",
      "A price chart",
      "A trading group"
    ]
  },
  {
    id: "easy-207",
    term: "Floor Price",
    category: "NFT",
    definition: "The cheapest price for any NFT in a specific collection right now.",
    useCase: "Checking floor price before buying into a new drop.",
    trenchExample: "Floor just pumped 40%, this collection is alive.",
    difficulty: "easy",
    distractors: [
      "The highest sale price",
      "Average price of all NFTs",
      "Creator's suggested price"
    ]
  },
  {
    id: "easy-208",
    term: "Rug Pull",
    category: "Security",
    definition: "When project creators take the money and abandon the community.",
    useCase: "Losing money after a new token's team rugged everyone.",
    trenchExample: "Got rugged again, devs sold and ran.",
    difficulty: "easy",
    distractors: [
      "A big price increase",
      "A successful community vote",
      "A temporary price dip"
    ]
  },
  {
    id: "easy-209",
    term: "Moon",
    category: "Slang",
    definition: "When a coin's price shoots up very high very quickly.",
    useCase: "Your small memecoin investment suddenly mooning 20x.",
    trenchExample: "This coin actually mooning, 30x from entry.",
    difficulty: "easy",
    distractors: [
      "Price slowly dropping",
      "Sideways movement",
      "Reaching lowest price"
    ]
  },
  {
    id: "easy-210",
    term: "NGMI",
    category: "Slang",
    definition: "Not Gonna Make It. Said to people making bad crypto decisions.",
    useCase: "Selling Bitcoin right before a huge rally.",
    trenchExample: "Sold the bottom again, NGMI vibes.",
    difficulty: "easy",
    distractors: [
      "A strategy for success",
      "Celebrating gains",
      "Being early on a project"
    ]
  },
  {
    id: "easy-211",
    term: "WAGMI",
    category: "Slang",
    definition: "We're All Gonna Make It. Positive words to keep the community motivated.",
    useCase: "Posting WAGMI during a market dip.",
    trenchExample: "Bear market now but WAGMI soon, keep stacking.",
    difficulty: "easy",
    distractors: [
      "Warning of crash",
      "Time to sell everything",
      "Only few will succeed"
    ]
  },
  {
    id: "easy-212",
    term: "Diamond Hands",
    category: "Slang",
    definition: "Holding your crypto strongly even during big price drops.",
    useCase: "Refusing to sell during a 50% crash.",
    trenchExample: "Diamond hands through this bloodbath.",
    difficulty: "easy",
    distractors: [
      "Selling at small profits",
      "Frequent trading",
      "Panic selling"
    ]
  },
  {
    id: "easy-213",
    term: "Paper Hands",
    category: "Slang",
    definition: "Selling too quickly out of fear when price drops.",
    useCase: "Selling your coins after a 10% dip.",
    trenchExample: "Paper hands sold at -20%, now it's rebounding.",
    difficulty: "easy",
    distractors: [
      "Strong holding",
      "Buying the dip",
      "Calm long-term thinking"
    ]
  },
  {
    id: "easy-214",
    term: "Smart Contract",
    category: "Blockchain",
    definition: "Self-running code on the blockchain that executes automatically.",
    useCase: "Using a smart contract to swap tokens on a DEX.",
    trenchExample: "Interacted with the contract, hope no bugs.",
    difficulty: "easy",
    distractors: [
      "A legal paper agreement",
      "Wallet software",
      "A trading bot"
    ]
  },
  {
    id: "easy-215",
    term: "DEX",
    category: "DeFi",
    definition: "A decentralized exchange where you trade directly from your wallet.",
    useCase: "Swapping tokens on Uniswap without creating an account.",
    trenchExample: "Big swap on DEX, no KYC ever.",
    difficulty: "easy",
    distractors: [
      "A company-run exchange",
      "An NFT marketplace",
      "A price checker app"
    ]
  },
  {
    id: "easy-216",
    term: "CEX",
    category: "Exchange",
    definition: "A centralized exchange like Binance where you sign up with an account.",
    useCase: "Buying Bitcoin with dollars on a CEX.",
    trenchExample: "Withdrew everything from CEX to self custody.",
    difficulty: "easy",
    distractors: [
      "A fully decentralized platform",
      "NFT only marketplace",
      "Mobile only app"
    ]
  },
  {
    id: "easy-217",
    term: "Bull Market",
    category: "Market",
    definition: "A period when most crypto prices are rising strongly.",
    useCase: "Making profits across your portfolio in a bull market.",
    trenchExample: "Bull market back, everything pumping.",
    difficulty: "easy",
    distractors: [
      "Prices falling for months",
      "Quiet sideways market",
      "Right after a crash"
    ]
  },
  {
    id: "easy-218",
    term: "Bear Market",
    category: "Market",
    definition: "A long period when most crypto prices are falling.",
    useCase: "Accumulating coins during the bear market.",
    trenchExample: "This bear is painful but great for buying.",
    difficulty: "easy",
    distractors: [
      "Strong rising prices",
      "Very stable prices",
      "Short term moves"
    ]
  },
  {
    id: "easy-219",
    term: "ATH",
    category: "Market",
    definition: "All Time High — the highest price a coin has reached.",
    useCase: "Bitcoin making a new ATH.",
    trenchExample: "New ATH just printed, let's celebrate.",
    difficulty: "easy",
    distractors: [
      "The lowest price ever",
      "Average monthly price",
      "Your buy-in price"
    ]
  },
  {
    id: "easy-220",
    term: "Ape",
    category: "Slang",
    definition: "Buying a coin impulsively with little research.",
    useCase: "Aping into a trending memecoin.",
    trenchExample: "Aped my last 500 bucks, let's ride.",
    difficulty: "easy",
    distractors: [
      "Careful research",
      "Taking profits",
      "Long term holding"
    ]
  },
  {
    id: "easy-221",
    term: "Rekt",
    category: "Slang",
    definition: "Losing a lot of money from bad trades or market moves.",
    useCase: "Getting rekt after buying at the absolute top.",
    trenchExample: "Got rekt on that leverage play.",
    difficulty: "easy",
    distractors: [
      "Making huge profits",
      "Recovering losses",
      "Safe stable portfolio"
    ]
  },
  {
    id: "easy-222",
    term: "DYOR",
    category: "Slang",
    definition: "Do Your Own Research — always check projects yourself.",
    useCase: "Researching a shilled token before buying.",
    trenchExample: "DYOR before you ape, CT lies sometimes.",
    difficulty: "easy",
    distractors: [
      "Blindly following influencers",
      "Buying friend recommendations",
      "Hype only investing"
    ]
  },
  {
    id: "easy-223",
    term: "GM",
    category: "Slang",
    definition: "Good Morning — daily greeting in crypto communities.",
    useCase: "Posting GM to start the day with frens.",
    trenchExample: "GM frens, hope today is green.",
    difficulty: "easy",
    distractors: [
      "A pump signal",
      "Sell signal",
      "Trading code"
    ]
  },
  {
    id: "easy-224",
    term: "LFG",
    category: "Slang",
    definition: "Let's Fucking Go — expression of excitement.",
    useCase: "When price starts pumping hard.",
    trenchExample: "Partnership dropped, LFG!!!",
    difficulty: "easy",
    distractors: [
      "Time to sell",
      "Calm investing",
      "Taking profits"
    ]
  },
  {
    id: "easy-225",
    term: "Whale",
    category: "Market",
    definition: "Someone who owns a very large amount of crypto.",
    useCase: "Watching whale wallets move big money.",
    trenchExample: "Whale just accumulated 1000 BTC.",
    difficulty: "easy",
    distractors: [
      "Tiny bag holder",
      "Brand new user",
      "Frequent seller"
    ]
  },
  {
    id: "easy-226",
    term: "Degen",
    category: "Slang",
    definition: "A high-risk gambler in crypto who chases big rewards.",
    useCase: "Going full degen on a new memecoin launch.",
    trenchExample: "Degen mode on, 50x or nothing.",
    difficulty: "easy",
    distractors: [
      "Safe conservative investor",
      "Bitcoin only holder",
      "Professional advisor"
    ]
  },
  {
    id: "easy-227",
    term: "Alpha",
    category: "Slang",
    definition: "Early information about projects before most people know.",
    useCase: "Getting alpha from a private group chat.",
    trenchExample: "Real alpha dropped, don't sleep.",
    difficulty: "easy",
    distractors: [
      "Public news",
      "Old information",
      "Negative FUD"
    ]
  },
  {
    id: "easy-228",
    term: "Memecoin",
    category: "Slang",
    definition: "A joke cryptocurrency based on internet memes.",
    useCase: "Buying a dog-themed memecoin for fun.",
    trenchExample: "This cat memecoin actually sending.",
    difficulty: "easy",
    distractors: [
      "Serious tech project",
      "Dollar-backed stablecoin",
      "Payment only coin"
    ]
  },
  {
    id: "easy-229",
    term: "Impermanent Loss",
    category: "DeFi",
    definition: "Losing value from providing liquidity when prices change.",
    useCase: "Checking your LP position after big price move.",
    trenchExample: "Impermanent loss eating me but fees helping.",
    difficulty: "easy",
    distractors: [
      "Guaranteed profit",
      "Network outage",
      "High staking yield"
    ]
  },
  {
    id: "easy-230",
    term: "Slippage",
    category: "DeFi",
    definition: "Getting a worse price than expected when swapping due to market movement.",
    useCase: "Increasing slippage tolerance on volatile trades.",
    trenchExample: "Too much slippage, lost 12% on that swap.",
    difficulty: "easy",
    distractors: [
      "Gas fee",
      "Staking reward",
      "Phishing attack"
    ]
  },
  {
    id: "easy-231",
    term: "Liquidity Pool",
    category: "DeFi",
    definition: "Tokens locked together so people can trade against them.",
    useCase: "Adding ETH and USDC to a Uniswap pool.",
    trenchExample: "Added to LP, earning fees passively.",
    difficulty: "easy",
    distractors: [
      "Single coin wallet",
      "Token creation tool",
      "Daily chart"
    ]
  },
  {
    id: "easy-232",
    term: "APY",
    category: "DeFi",
    definition: "Yearly percentage return you can earn from DeFi activities.",
    useCase: "Choosing pools with higher APY.",
    trenchExample: "This farm showing 45% APY, risky but tempting.",
    difficulty: "easy",
    distractors: [
      "Current token price",
      "Total supply",
      "One-time bonus"
    ]
  },
  {
    id: "easy-233",
    term: "Lending",
    category: "DeFi",
    definition: "Supplying your crypto so others can borrow it and you earn interest.",
    useCase: "Lending stablecoins on Aave.",
    trenchExample: "Lending my USDT, getting paid daily.",
    difficulty: "easy",
    distractors: [
      "Selling your coins",
      "Staking for network",
      "Buying more"
    ]
  },
  {
    id: "easy-234",
    term: "Borrowing",
    category: "DeFi",
    definition: "Taking a loan using your crypto as collateral.",
    useCase: "Borrowing against your ETH without selling it.",
    trenchExample: "Borrowed USDC against my stack, still HODLing.",
    difficulty: "easy",
    distractors: [
      "Lending out crypto",
      "Bank loan",
      "Staking"
    ]
  },
  {
    id: "easy-235",
    term: "Stablecoin",
    category: "Tokenomics",
    definition: "Crypto designed to hold steady value, usually $1.",
    useCase: "Holding USDC during market crashes.",
    trenchExample: "Parked everything in stablecoins, waiting for dip.",
    difficulty: "easy",
    distractors: [
      "Wildly swinging coin",
      "Governance token",
      "Digital art NFT"
    ]
  },
  {
    id: "easy-236",
    term: "USDC",
    category: "Tokenomics",
    definition: "A stablecoin backed by US dollars from Circle.",
    useCase: "Using USDC for trading without volatility.",
    trenchExample: "Converted profits to USDC, safe for now.",
    difficulty: "easy",
    distractors: [
      "Dog memecoin",
      "Layer 2 chain",
      "Wallet brand"
    ]
  },
  {
    id: "easy-237",
    term: "USDT",
    category: "Tokenomics",
    definition: "Tether, the most used stablecoin pegged to the dollar.",
    useCase: "Trading pairs using USDT on exchanges.",
    trenchExample: "Swapped to USDT, avoiding the crash.",
    difficulty: "easy",
    distractors: [
      "Volatile coin",
      "Layer 2",
      "Governance token"
    ]
  },
  {
    id: "easy-238",
    term: "DAI",
    category: "Tokenomics",
    definition: "Decentralized stablecoin from MakerDAO.",
    useCase: "Generating DAI by locking collateral in Maker.",
    trenchExample: "Using DAI for stable DeFi plays.",
    difficulty: "easy",
    distractors: [
      "Centralized stablecoin",
      "Memecoin",
      "NFT"
    ]
  },
  {
    id: "easy-239",
    term: "Opensea",
    category: "NFT",
    definition: "The largest marketplace for buying and selling NFTs.",
    useCase: "Browsing and buying NFTs on Opensea.",
    trenchExample: "Sniped a rare one on Opensea.",
    difficulty: "easy",
    distractors: [
      "Token DEX",
      "Mobile wallet",
      "Blockchain"
    ]
  },
  {
    id: "easy-240",
    term: "Uniswap",
    category: "DeFi",
    definition: "Popular DEX for swapping tokens directly from wallet.",
    useCase: "Swapping ETH for new tokens on Uniswap.",
    trenchExample: "Another swap on Uniswap, easy life.",
    difficulty: "easy",
    distractors: [
      "Centralized exchange",
      "NFT market",
      "Lending site"
    ]
  },
  {
    id: "easy-241",
    term: "Metamask",
    category: "Infrastructure",
    definition: "Popular browser extension wallet for Web3.",
    useCase: "Using Metamask to connect to dApps.",
    trenchExample: "Metamask signature requested, checking carefully.",
    difficulty: "easy",
    distractors: [
      "Hardware wallet",
      "CEX",
      "NFT project"
    ]
  },
  {
    id: "easy-242",
    term: "Hardware Wallet",
    category: "Security",
    definition: "Physical device that keeps keys offline.",
    useCase: "Storing large amounts on a hardware wallet.",
    trenchExample: "Ledger arrived, moving big bags offline.",
    difficulty: "easy",
    distractors: [
      "Phone wallet",
      "Website",
      "Stablecoin"
    ]
  },
  {
    id: "easy-243",
    term: "Ledger",
    category: "Security",
    definition: "Popular hardware wallet brand.",
    useCase: "Setting up Ledger for secure storage.",
    trenchExample: "All funds now on Ledger, safe.",
    difficulty: "easy",
    distractors: [
      "Blockchain",
      "Memecoin",
      "DEX"
    ]
  },
  {
    id: "easy-244",
    term: "KYC",
    category: "Exchange",
    definition: "Identity verification required by many centralized platforms.",
    useCase: "Completing KYC to unlock higher limits on Coinbase.",
    trenchExample: "Did KYC finally, can now withdraw more.",
    difficulty: "easy",
    distractors: [
      "Free token reward",
      "Blockchain tx",
      "Voting system"
    ]
  },
  {
    id: "easy-245",
    term: "Burn",
    category: "Tokenomics",
    definition: "Permanently removing tokens from circulation.",
    useCase: "Project burning tokens to reduce supply.",
    trenchExample: "Massive burn just happened, bullish.",
    difficulty: "easy",
    distractors: [
      "Creating new tokens",
      "Sending to friend",
      "Staking lock"
    ]
  },
  {
    id: "easy-246",
    term: "Mint",
    category: "NFT",
    definition: "Creating a new NFT on the blockchain.",
    useCase: "Minting during a new collection launch.",
    trenchExample: "Minted 2, waiting for reveal.",
    difficulty: "easy",
    distractors: [
      "Selling NFT",
      "Burning",
      "Swapping"
    ]
  },
  {
    id: "easy-247",
    term: "Fork",
    category: "Blockchain",
    definition: "When a blockchain splits into two versions.",
    useCase: "Receiving coins from both sides after a fork.",
    trenchExample: "Got free coins from the fork.",
    difficulty: "easy",
    distractors: [
      "Wallet backup",
      "Fast tx",
      "Vote"
    ]
  },
  {
    id: "easy-248",
    term: "dApp",
    category: "Development",
    definition: "Decentralized app that runs on blockchain.",
    useCase: "Using a dApp like Uniswap.",
    trenchExample: "This dApp is smooth, connected wallet easily.",
    difficulty: "easy",
    distractors: [
      "Normal app",
      "Centralized site",
      "Hardware"
    ]
  },
  {
    id: "easy-249",
    term: "Transaction Hash",
    category: "Blockchain",
    definition: "Unique identifier for a specific blockchain transaction.",
    useCase: "Sharing tx hash to prove payment.",
    trenchExample: "Sent the tx hash to the team.",
    difficulty: "easy",
    distractors: [
      "Wallet address",
      "Seed phrase",
      "Block number"
    ]
  },
  {
    id: "easy-250",
    term: "Volume",
    category: "Market",
    definition: "Total amount of a coin being traded in a period.",
    useCase: "Checking high volume before entering a trade.",
    trenchExample: "Volume exploding, big move coming.",
    difficulty: "easy",
    distractors: [
      "Coin price",
      "Total supply",
      "Holder count"
    ]
  },
    {
    id: "easy-251",
    term: "Correction",
    category: "Market",
    definition: "A healthy drop in price after a strong increase. It's normal and often temporary.",
    useCase: "Buying more of your favorite coin during a 10-15% correction.",
    trenchExample: "This correction is healthy, loading up more before the next leg up.",
    difficulty: "easy",
    distractors: [
      "A total market crash",
      "A massive price pump",
      "Prices staying completely flat"
    ]
  },
  {
    id: "easy-252",
    term: "Support",
    category: "Market",
    definition: "A price level where a coin often stops falling because many people want to buy.",
    useCase: "Buying when the price reaches a strong support level.",
    trenchExample: "Bounced hard off support at 58k, bulls are in control.",
    difficulty: "easy",
    distractors: [
      "The highest price it can reach",
      "A place to store your coins",
      "A type of wallet security"
    ]
  },
  {
    id: "easy-253",
    term: "Resistance",
    category: "Market",
    definition: "A price level where a coin often stops rising because many people want to sell.",
    useCase: "Taking some profits when the price hits resistance.",
    trenchExample: "Hit resistance again, sold 30% of my bag.",
    difficulty: "easy",
    distractors: [
      "A level where price keeps rising",
      "Community support chat",
      "A security setting"
    ]
  },
  {
    id: "easy-254",
    term: "Portfolio",
    category: "Market",
    definition: "All the different cryptocurrencies you own together.",
    useCase: "Checking your portfolio value every morning on a tracking app.",
    trenchExample: "My portfolio finally back in profit after that long bear.",
    difficulty: "easy",
    distractors: [
      "A single coin",
      "A trading strategy",
      "A type of wallet"
    ]
  },
  {
    id: "easy-255",
    term: "Recovery",
    category: "Market",
    definition: "When prices start going back up after a big drop or bear market.",
    useCase: "Buying more coins during the early recovery phase.",
    trenchExample: "First signs of recovery, time to accumulate.",
    difficulty: "easy",
    distractors: [
      "A market crash",
      "Prices going sideways",
      "Whales selling off"
    ]
  },
  {
    id: "easy-256",
    term: "Crash",
    category: "Market",
    definition: "A sudden and very sharp drop in crypto prices across the market.",
    useCase: "Holding through the 2022 crypto crash without selling.",
    trenchExample: "Survived another crash, buying the blood.",
    difficulty: "easy",
    distractors: [
      "A strong bull run",
      "A calm stable period",
      "A small daily dip"
    ]
  },
  {
    id: "easy-257",
    term: "Bull Run",
    category: "Market",
    definition: "A long exciting period where most crypto prices keep rising.",
    useCase: "Making great returns throughout a bull run.",
    trenchExample: "Bull run season is back, everything is flying.",
    difficulty: "easy",
    distractors: [
      "A long bear market",
      "Prices staying flat",
      "A short price spike"
    ]
  },
  {
    id: "easy-258",
    term: "Order Book",
    category: "Exchange",
    definition: "A live list showing all the buy and sell orders for a trading pair.",
    useCase: "Checking the order book to see where big buy walls are.",
    trenchExample: "Order book looking stacked on the buy side, bullish.",
    difficulty: "easy",
    distractors: [
      "Your wallet balance",
      "A blockchain explorer page",
      "A group chat"
    ]
  },
  {
    id: "easy-259",
    term: "Market Order",
    category: "Exchange",
    definition: "Buying or selling crypto instantly at the current market price.",
    useCase: "Using a market order when you want to buy right away.",
    trenchExample: "Hit market order and got filled fast.",
    difficulty: "easy",
    distractors: [
      "A delayed order at specific price",
      "A staking transaction",
      "A wallet backup"
    ]
  },
  {
    id: "easy-260",
    term: "Limit Order",
    category: "Exchange",
    definition: "Setting an order to buy or sell only when the price reaches your chosen level.",
    useCase: "Placing a limit order to buy if Bitcoin drops to $55k.",
    trenchExample: "Limit order filled at support, nice entry.",
    difficulty: "easy",
    distractors: [
      "Buying immediately at current price",
      "A type of scam",
      "A wallet connection"
    ]
  },
  {
    id: "easy-261",
    term: "Stop Loss",
    category: "Exchange",
    definition: "An automatic sell order that triggers if the price drops too much.",
    useCase: "Setting a stop loss to protect yourself from big losses.",
    trenchExample: "Stop loss saved me from getting rekt today.",
    difficulty: "easy",
    distractors: [
      "A guaranteed profit tool",
      "A manual sell button",
      "A buy order at higher price"
    ]
  },
  {
    id: "easy-262",
    term: "Take Profit",
    category: "Exchange",
    definition: "An automatic sell order that triggers when the price reaches your target.",
    useCase: "Setting take profit at 2x to lock in gains.",
    trenchExample: "Take profit hit, sold half my position.",
    difficulty: "easy",
    distractors: [
      "A forever hold strategy",
      "A buy order",
      "A community event"
    ]
  },
  {
    id: "easy-263",
    term: "Gas Limit",
    category: "DeFi",
    definition: "The maximum gas you allow for a transaction to complete.",
    useCase: "Raising gas limit when a complex swap keeps failing.",
    trenchExample: "Increased gas limit and it finally went through.",
    difficulty: "easy",
    distractors: [
      "The exact fee you pay",
      "A price target",
      "Staking reward rate"
    ]
  },
  {
    id: "easy-264",
    term: "Nonce",
    category: "Blockchain",
    definition: "A unique number used in each transaction to keep everything in order.",
    useCase: "Fixing a nonce error by speeding up or canceling a stuck transaction.",
    trenchExample: "Nonce too low again, had to cancel and resend.",
    difficulty: "easy",
    distractors: [
      "A type of token",
      "Your wallet password",
      "A seed phrase word"
    ]
  },
  {
    id: "easy-265",
    term: "Block Time",
    category: "Blockchain",
    definition: "How long it usually takes to create a new block on the chain.",
    useCase: "Solana having much faster block time than Ethereum.",
    trenchExample: "Block time is super fast here, transactions feel instant.",
    difficulty: "easy",
    distractors: [
      "Transaction fee amount",
      "Wallet loading time",
      "Airdrop claim time"
    ]
  },
  {
    id: "easy-266",
    term: "Finality",
    category: "Blockchain",
    definition: "The moment a transaction becomes permanent and unchangeable.",
    useCase: "Waiting for finality before considering funds fully received.",
    trenchExample: "Finality reached after 30 seconds, safe.",
    difficulty: "easy",
    distractors: [
      "A pending transaction",
      "Wallet sync",
      "Test transaction"
    ]
  },
  {
    id: "easy-267",
    term: "Public Blockchain",
    category: "Blockchain",
    definition: "A blockchain that anyone can read and use without asking permission.",
    useCase: "Bitcoin and Ethereum being public blockchains.",
    trenchExample: "Love that everything is public and transparent.",
    difficulty: "easy",
    distractors: [
      "A private company server",
      "A permissioned network",
      "A secret database"
    ]
  },
  {
    id: "easy-268",
    term: "Royalties",
    category: "NFT",
    definition: "Automatic payments to the original creator every time their NFT is resold.",
    useCase: "Earning royalties when someone flips your NFT.",
    trenchExample: "Got 5% royalty on that resale, nice.",
    difficulty: "easy",
    distractors: [
      "One-time mint fee",
      "DEX trading fee",
      "Gas cost"
    ]
  },
  {
    id: "easy-269",
    term: "Rarity",
    category: "NFT",
    definition: "How uncommon and special a particular NFT is inside its collection.",
    useCase: "Buying NFTs with high rarity scores.",
    trenchExample: "This one has top 1% rarity, jackpot.",
    difficulty: "easy",
    distractors: [
      "The current price",
      "How many copies exist",
      "The creator name"
    ]
  },
  {
    id: "easy-270",
    term: "Reveal",
    category: "NFT",
    definition: "The moment when the hidden images of newly minted NFTs are shown.",
    useCase: "Waiting excitedly for the reveal of your minted NFTs.",
    trenchExample: "Reveal just dropped and they look clean.",
    difficulty: "easy",
    distractors: [
      "The minting process",
      "Selling the NFT",
      "Burning tokens"
    ]
  },
  {
    id: "easy-271",
    term: "Trait",
    category: "NFT",
    definition: "A specific visual feature on an NFT like hat, background, or eyes.",
    useCase: "Hunting for NFTs with rare traits.",
    trenchExample: "Got one with glowing trait, super rare.",
    difficulty: "easy",
    distractors: [
      "A coin type",
      "A trading pair",
      "A blockchain name"
    ]
  },
  {
    id: "easy-272",
    term: "Collection",
    category: "NFT",
    definition: "A group of NFTs released together under one project or theme.",
    useCase: "Collecting multiple pieces from the same NFT collection.",
    trenchExample: "Building a full set from this collection.",
    difficulty: "easy",
    distractors: [
      "A single NFT",
      "A wallet app",
      "A trading strategy"
    ]
  },
  {
    id: "easy-273",
    term: "Community",
    category: "Governance",
    definition: "The people who support and build around a crypto project.",
    useCase: "Joining a project's Discord to be part of the community.",
    trenchExample: "This community is actually strong and helpful.",
    difficulty: "easy",
    distractors: [
      "A type of token",
      "A price tracking tool",
      "A wallet feature"
    ]
  },
  {
    id: "easy-274",
    term: "Token Voting",
    category: "Governance",
    definition: "Using your tokens to vote on decisions for a project or DAO.",
    useCase: "Voting with your governance tokens on a proposal.",
    trenchExample: "Used my tokens for token voting, felt powerful.",
    difficulty: "easy",
    distractors: [
      "Sending a normal transaction",
      "Staking for yield",
      "Swapping tokens"
    ]
  },
  {
    id: "easy-275",
    term: "Bank Run",
    category: "Market",
    definition: "When many users withdraw their funds at the same time from a platform.",
    useCase: "Seeing a bank run start on a DeFi protocol.",
    trenchExample: "Bank run happening, get out while you can.",
    difficulty: "easy",
    distractors: [
      "Massive deposits coming in",
      "A strong bull rally",
      "A quiet stable time"
    ]
  },
  {
    id: "easy-276",
    term: "Pump",
    category: "Market",
    definition: "A fast and strong upward movement in a coin's price.",
    useCase: "Riding a memecoin pump for quick profits.",
    trenchExample: "This token pumping hard right now.",
    difficulty: "easy",
    distractors: [
      "A fast price drop",
      "Slow steady growth",
      "Sideways movement"
    ]
  },
  {
    id: "easy-277",
    term: "Dump",
    category: "Market",
    definition: "A fast and heavy downward movement in a coin's price.",
    useCase: "Watching a coin dump after the hype dies.",
    trenchExample: "Everyone dumping together, chart is red.",
    difficulty: "easy",
    distractors: [
      "Strong price increase",
      "Stable prices",
      "Small normal dip"
    ]
  },
  {
    id: "easy-278",
    term: "Liquidity",
    category: "DeFi",
    definition: "How easily you can buy or sell without moving the price too much.",
    useCase: "Trading on high liquidity pairs to avoid bad slippage.",
    trenchExample: "This pair has crazy liquidity, no slippage at all.",
    difficulty: "easy",
    distractors: [
      "Total coin supply",
      "Gas fee amount",
      "Security level"
    ]
  },
  {
    id: "easy-279",
    term: "Node",
    category: "Blockchain",
    definition: "A computer that runs the blockchain software and helps the network.",
    useCase: "Running your own node to verify transactions yourself.",
    trenchExample: "Synced my node, now fully independent.",
    difficulty: "easy",
    distractors: [
      "A cryptocurrency",
      "A wallet address",
      "A trading order"
    ]
  },
  {
    id: "easy-280",
    term: "Block",
    category: "Blockchain",
    definition: "A group of transactions bundled together on the blockchain.",
    useCase: "Waiting for your transaction to be added to the next block.",
    trenchExample: "Tx landed in the new block, confirmed.",
    difficulty: "easy",
    distractors: [
      "A single transaction",
      "Wallet backup",
      "Chat message"
    ]
  },
  {
    id: "easy-281",
    term: "Transaction",
    category: "Blockchain",
    definition: "The act of sending or receiving crypto on the blockchain.",
    useCase: "Sending ETH to a friend as a simple transaction.",
    trenchExample: "Sent the transaction, now waiting for confirmation.",
    difficulty: "easy",
    distractors: [
      "Wallet address",
      "Seed phrase",
      "Price chart"
    ]
  },
  {
    id: "easy-282",
    term: "Accumulation",
    category: "Market",
    definition: "The phase where big players quietly buy before a price rise.",
    useCase: "Accumulating coins during bear market.",
    trenchExample: "Accumulation phase is the best time to stack.",
    difficulty: "easy",
    distractors: [
      "Selling phase",
      "Massive pump",
      "Community party"
    ]
  },
  {
    id: "easy-283",
    term: "Distribution",
    category: "Market",
    definition: "When large holders sell their coins after a big price run.",
    useCase: "Watching for distribution signs near market tops.",
    trenchExample: "Whales distributing, better be careful.",
    difficulty: "easy",
    distractors: [
      "Buying phase",
      "Bull signal",
      "Stable time"
    ]
  },
  {
    id: "easy-284",
    term: "Trend",
    category: "Market",
    definition: "The overall direction the price is moving.",
    useCase: "Following the current uptrend in a bull market.",
    trenchExample: "Trend is your friend, riding it up.",
    difficulty: "easy",
    distractors: [
      "One candle",
      "Wallet type",
      "Security tool"
    ]
  },
  {
    id: "easy-285",
    term: "2FA",
    category: "Security",
    definition: "Extra login protection that needs a second code or device.",
    useCase: "Enabling 2FA on all your crypto accounts.",
    trenchExample: "2FA saved my account from a hack attempt.",
    difficulty: "easy",
    distractors: [
      "A wallet app",
      "Recovery phrase",
      "Gas setting"
    ]
  },
  {
    id: "easy-286",
    term: "Drainer",
    category: "Security",
    definition: "Malicious site or contract that steals funds when you connect.",
    useCase: "Avoiding suspicious links to prevent drainer attacks.",
    trenchExample: "Lost funds to a drainer, revoked everything now.",
    difficulty: "easy",
    distractors: [
      "Legit DeFi app",
      "Hardware wallet",
      "Giveaway"
    ]
  },
  {
    id: "easy-287",
    term: "Scam",
    category: "Security",
    definition: "Fake project or offer made to steal your crypto.",
    useCase: "Spotting obvious scam tokens promising huge returns.",
    trenchExample: "This is clearly a scam, don't ape.",
    difficulty: "easy",
    distractors: [
      "Legit project",
      "Real airdrop",
      "Trusted exchange"
    ]
  },
  {
    id: "easy-288",
    term: "Wrapped Token",
    category: "Tokenomics",
    definition: "A token version of another crypto made to work on a different chain.",
    useCase: "Using Wrapped ETH on another blockchain for DeFi.",
    trenchExample: "Wrapped my BTC so I can use it in DeFi.",
    difficulty: "easy",
    distractors: [
      "Brand new coin",
      "Stablecoin",
      "NFT"
    ]
  },
  {
    id: "easy-289",
    term: "Proposal",
    category: "Governance",
    definition: "A suggestion for changes in a DAO that members can vote on.",
    useCase: "Reading and voting on a new governance proposal.",
    trenchExample: "Voted yes on the latest proposal.",
    difficulty: "easy",
    distractors: [
      "Price prediction",
      "Token launch",
      "Marketing post"
    ]
  },
  {
    id: "easy-290",
    term: "Vote",
    category: "Governance",
    definition: "Using your tokens to support or reject ideas in a DAO.",
    useCase: "Voting with governance tokens on project direction.",
    trenchExample: "Cast my vote, hope it passes.",
    difficulty: "easy",
    distractors: [
      "Sending crypto",
      "Buying coins",
      "Staking"
    ]
  },
  {
    id: "easy-291",
    term: "BNB Chain",
    category: "Blockchain",
    definition: "Binance's blockchain known for low fees and speed.",
    useCase: "Using BNB Chain for cheap everyday transactions.",
    trenchExample: "Moved to BNB Chain, fees actually make sense.",
    difficulty: "easy",
    distractors: [
      "Stablecoin",
      "Hardware wallet",
      "NFT platform"
    ]
  },
  {
    id: "easy-292",
    term: "Avalanche",
    category: "Blockchain",
    definition: "A fast blockchain with quick finality and low costs.",
    useCase: "Trading on Avalanche for fast confirmations.",
    trenchExample: "Avalanche transactions are lightning fast.",
    difficulty: "easy",
    distractors: [
      "Stablecoin",
      "Memecoin",
      "Wallet"
    ]
  },
  {
    id: "easy-293",
    term: "Fantom",
    category: "Blockchain",
    definition: "A fast blockchain focused on low fees and high speed.",
    useCase: "Using Fantom for smooth DeFi experience.",
    trenchExample: "Fantom still delivering cheap and fast txs.",
    difficulty: "easy",
    distractors: [
      "Layer 2",
      "Stablecoin",
      "NFT collection"
    ]
  },
  {
    id: "easy-294",
    term: "Emission",
    category: "Tokenomics",
    definition: "The speed at which new tokens are released into circulation.",
    useCase: "Checking emission schedule before investing.",
    trenchExample: "High emission coming soon, might sell pressure.",
    difficulty: "easy",
    distractors: [
      "One-time mint",
      "Token burn",
      "Trading fee"
    ]
  },
  {
    id: "easy-295",
    term: "Vesting",
    category: "Tokenomics",
    definition: "Gradual unlocking of tokens over time.",
    useCase: "Waiting for team vesting to end before expecting sells.",
    trenchExample: "Vesting ends next quarter, watch out.",
    difficulty: "easy",
    distractors: [
      "Instant unlock",
      "Staking reward",
      "Liquidity add"
    ]
  },
  {
    id: "easy-296",
    term: "Allocation",
    category: "Tokenomics",
    definition: "How tokens are divided between team, investors, and community.",
    useCase: "Reviewing token allocation before buying.",
    trenchExample: "Fair allocation, team only 12%.",
    difficulty: "easy",
    distractors: [
      "Current price",
      "Trading volume",
      "Gas fee"
    ]
  },
  {
    id: "easy-297",
    term: "Total Supply",
    category: "Tokenomics",
    definition: "The maximum number of tokens that will ever exist.",
    useCase: "Comparing total supply across different coins.",
    trenchExample: "Only 1 billion total supply, good for growth.",
    difficulty: "easy",
    distractors: [
      "Coins currently trading",
      "Daily volume",
      "Holder count"
    ]
  },
  {
    id: "easy-298",
    term: "Circulating Supply",
    category: "Market",
    definition: "The amount of coins currently available in the market.",
    useCase: "Calculating market cap using circulating supply.",
    trenchExample: "High circulating supply already priced in.",
    difficulty: "easy",
    distractors: [
      "Maximum possible supply",
      "Daily trading volume",
      "Number of wallets"
    ]
  },
  {
    id: "easy-299",
    term: "ATL",
    category: "Market",
    definition: "All Time Low — the cheapest price a coin has ever been.",
    useCase: "Buying near ATL in a deep bear market.",
    trenchExample: "Just hit ATL, loading heavy bags.",
    difficulty: "easy",
    distractors: [
      "Highest price ever",
      "Yesterday's price",
      "Your entry price"
    ]
  },
  {
    id: "easy-300",
    term: "Web3",
    category: "Infrastructure",
    definition: "The new internet where you own your data and assets through wallets and blockchain.",
    useCase: "Logging into websites with your wallet instead of username and password.",
    trenchExample: "Web3 is the future, own your stuff.",
    difficulty: "easy",
    distractors: [
      "A programming language",
      "A new coin",
      "Old internet version"
    ]
  },
    {
    id: "easy-301",
    term: "Web2",
    category: "Infrastructure",
    definition: "The current internet controlled by big companies where you don't own your data.",
    useCase: "Logging into websites with email and password instead of your wallet.",
    trenchExample: "Tired of Web2 selling my data, moving everything to Web3.",
    difficulty: "easy",
    distractors: [
      "The blockchain version of the internet",
      "A type of cryptocurrency",
      "A hardware wallet brand"
    ]
  },
  {
    id: "easy-302",
    term: "Depeg",
    category: "Market",
    definition: "When a stablecoin loses its $1 value and starts trading differently.",
    useCase: "Watching a stablecoin depeg during market panic.",
    trenchExample: "Stablecoin just depegged hard, everyone panicking.",
    difficulty: "easy",
    distractors: [
      "A price increase",
      "A successful launch",
      "A new partnership"
    ]
  },
  {
    id: "easy-303",
    term: "Liquidity Crisis",
    category: "Market",
    definition: "When there are not enough buyers or sellers, causing wild price swings.",
    useCase: "Seeing huge price wicks during a liquidity crisis.",
    trenchExample: "Liquidity crisis hitting, massive wicks everywhere.",
    difficulty: "easy",
    distractors: [
      "High trading volume period",
      "Very stable prices",
      "A strong bull market"
    ]
  },
  {
    id: "easy-304",
    term: "Coinbase Wallet",
    category: "Infrastructure",
    definition: "A mobile wallet created by Coinbase for storing crypto and using dApps.",
    useCase: "Using Coinbase Wallet on your phone to connect to new Web3 sites.",
    trenchExample: "Switched to Coinbase Wallet, mobile degenning is easier now.",
    difficulty: "easy",
    distractors: [
      "The main Coinbase exchange",
      "A hardware wallet",
      "A Layer 2 blockchain"
    ]
  },
  {
    id: "easy-305",
    term: "Trezor",
    category: "Security",
    definition: "A popular hardware wallet that keeps your keys offline.",
    useCase: "Setting up Trezor to securely store long-term holdings.",
    trenchExample: "Moved my stack to Trezor, finally breathing easy.",
    difficulty: "easy",
    distractors: [
      "A blockchain network",
      "A memecoin project",
      "A decentralized exchange"
    ]
  },
  {
    id: "easy-306",
    term: "Aave",
    category: "DeFi",
    definition: "A leading DeFi platform for lending and borrowing crypto.",
    useCase: "Supplying USDC on Aave to earn interest.",
    trenchExample: "Supplied on Aave again, yield looking good.",
    difficulty: "easy",
    distractors: [
      "An NFT marketplace",
      "A centralized exchange",
      "A hardware wallet brand"
    ]
  },
  {
    id: "easy-307",
    term: "Compound",
    category: "DeFi",
    definition: "A DeFi protocol that lets you lend and borrow assets.",
    useCase: "Earning yield by supplying assets on Compound.",
    trenchExample: "Using Compound for steady passive income.",
    difficulty: "easy",
    distractors: [
      "A centralized bank",
      "An NFT project",
      "A trading bot"
    ]
  },
  {
    id: "easy-308",
    term: "Blur",
    category: "NFT",
    definition: "A fast NFT marketplace popular for professional traders.",
    useCase: "Sweeping NFTs on Blur during a floor dip.",
    trenchExample: "Swept the floor on Blur, got some nice ones cheap.",
    difficulty: "easy",
    distractors: [
      "A memecoin",
      "A wallet app",
      "A Layer 2 chain"
    ]
  },
  {
    id: "easy-309",
    term: "Jeet",
    category: "Slang",
    definition: "Someone who sells their coins too early out of fear.",
    useCase: "Watching a jeet sell right before a big pump.",
    trenchExample: "Weak jeet sold the bottom again, now it's pumping.",
    difficulty: "easy",
    distractors: [
      "A strong diamond hands holder",
      "A big whale buyer",
      "A patient long-term investor"
    ]
  },
  {
    id: "easy-310",
    term: "GN",
    category: "Slang",
    definition: "Good Night — a friendly goodbye used in crypto chats.",
    useCase: "Posting GN to the group before sleeping.",
    trenchExample: "GN frens, wake up to green dildos.",
    difficulty: "easy",
    distractors: [
      "A sell signal",
      "A type of token",
      "A trading strategy"
    ]
  },
  {
    id: "easy-311",
    term: "Wen Moon",
    category: "Slang",
    definition: "Playful way of asking when a coin will moon.",
    useCase: "Spamming wen moon in a coin's Telegram.",
    trenchExample: "Wen moon ser? Holding since last year.",
    difficulty: "easy",
    distractors: [
      "A serious timing strategy",
      "A new blockchain",
      "A stablecoin name"
    ]
  },
  {
    id: "easy-312",
    term: "Maxi",
    category: "Slang",
    definition: "Someone who believes their favorite coin is superior to all others.",
    useCase: "Debating with a Bitcoin Maxi.",
    trenchExample: "ETH maxi coping while BTC prints new ATH.",
    difficulty: "easy",
    distractors: [
      "A diversified investor",
      "A new beginner",
      "A degen gambler"
    ]
  },
  {
    id: "easy-313",
    term: "Based",
    category: "Slang",
    definition: "Something honest, respectable, or unapologetically good.",
    useCase: "Calling a project based when the team delivers.",
    trenchExample: "Dev is actually based, shipped on time.",
    difficulty: "easy",
    distractors: [
      "A scammy project",
      "Old outdated idea",
      "Something weak"
    ]
  },
  {
    id: "easy-314",
    term: "Chad",
    category: "Slang",
    definition: "A bold, confident degen who makes big winning moves.",
    useCase: "Being called a Chad after a successful high-risk trade.",
    trenchExample: "Chad move buying the dip, now up 5x.",
    difficulty: "easy",
    distractors: [
      "A scared paper hands",
      "A losing trader",
      "A risk-averse person"
    ]
  },
  {
    id: "easy-315",
    term: "Shill",
    category: "Slang",
    definition: "Aggressively promoting a coin or project.",
    useCase: "Seeing someone shill their bags in chat.",
    trenchExample: "Stop shilling your bags, we see the chart.",
    difficulty: "easy",
    distractors: [
      "Careful research",
      "Quiet holding",
      "Taking profits calmly"
    ]
  },
  {
    id: "easy-316",
    term: "Bag",
    category: "Slang",
    definition: "The crypto you are holding in your portfolio.",
    useCase: "Referring to your heavy Bitcoin holdings as your bag.",
    trenchExample: "My bags are heavy but diamond hands.",
    difficulty: "easy",
    distractors: [
      "A small position",
      "A type of scam",
      "A trading tool"
    ]
  },
  {
    id: "easy-317",
    term: "Cope",
    category: "Slang",
    definition: "Trying to justify or deny a bad situation.",
    useCase: "Watching someone cope after getting rugged.",
    trenchExample: "Massive cope after that -90% dump.",
    difficulty: "easy",
    distractors: [
      "Celebrating a win",
      "Accepting reality",
      "Smart decision making"
    ]
  },
  {
    id: "easy-318",
    term: "Few",
    category: "Slang",
    definition: "Short for 'few understand' — something only insiders get.",
    useCase: "Posting 'few' when spotting early alpha.",
    trenchExample: "This narrative is early, few.",
    difficulty: "easy",
    distractors: [
      "Something everyone knows",
      "Obvious information",
      "Common knowledge"
    ]
  },
  {
    id: "easy-319",
    term: "Probably Nothing",
    category: "Slang",
    definition: "Sarcastic way of saying something is likely very important.",
    useCase: "Posting whale accumulation with 'probably nothing'.",
    trenchExample: "Whale just bought 2M, probably nothing.",
    difficulty: "easy",
    distractors: [
      "Clear bad news",
      "Obvious sell signal",
      "Something definitely major"
    ]
  },
  {
    id: "easy-320",
    term: "IYKYK",
    category: "Slang",
    definition: "If You Know You Know — for insider knowledge.",
    useCase: "Sharing a subtle alpha with IYKYK.",
    trenchExample: "New meta cooking, IYKYK.",
    difficulty: "easy",
    distractors: [
      "Public information",
      "Something obvious to all",
      "Beginner tutorial"
    ]
  },
  {
    id: "easy-321",
    term: "Normie",
    category: "Slang",
    definition: "A person new to crypto who doesn't understand the culture yet.",
    useCase: "Explaining gas fees to a normie friend.",
    trenchExample: "My normie friend still uses banks, poor guy.",
    difficulty: "easy",
    distractors: [
      "Experienced degen",
      "Crypto whale",
      "Professional trader"
    ]
  },
  {
    id: "easy-322",
    term: "CT",
    category: "Slang",
    definition: "Crypto Twitter — the active crypto community on X.",
    useCase: "Spending hours scrolling CT for alpha.",
    trenchExample: "CT is on fire today with all these calls.",
    difficulty: "easy",
    distractors: [
      "A blockchain",
      "A wallet",
      "An exchange"
    ]
  },
  {
    id: "easy-323",
    term: "Ser",
    category: "Slang",
    definition: "Friendly way to say 'sir' in crypto chats.",
    useCase: "Addressing someone respectfully as Ser in Discord.",
    trenchExample: "Ser, when is the airdrop claiming?",
    difficulty: "easy",
    distractors: [
      "A token name",
      "A market signal",
      "A sell warning"
    ]
  },
  {
    id: "easy-324",
    term: "Fren",
    category: "Slang",
    definition: "Short for friend, used warmly in the community.",
    useCase: "Thanking a fren for sharing good alpha.",
    trenchExample: "Thanks fren, you saved me from that rug.",
    difficulty: "easy",
    distractors: [
      "An enemy",
      "A financial term",
      "A blockchain feature"
    ]
  },
  {
    id: "easy-325",
    term: "Hack",
    category: "Security",
    definition: "When attackers steal funds from a project or wallet.",
    useCase: "Reading about the latest DeFi protocol hack.",
    trenchExample: "Another hack, revoke your approvals frens.",
    difficulty: "easy",
    distractors: [
      "A successful launch",
      "A big airdrop",
      "A price increase"
    ]
  },
  {
    id: "easy-326",
    term: "Exploit",
    category: "Security",
    definition: "Using a bug in code to steal money illegally.",
    useCase: "A project losing funds due to a smart contract exploit.",
    trenchExample: "They exploited the contract in minutes.",
    difficulty: "easy",
    distractors: [
      "A new feature",
      "A normal update",
      "A marketing event"
    ]
  },
  {
    id: "easy-327",
    term: "Audit",
    category: "Security",
    definition: "Professional security review of smart contract code.",
    useCase: "Only investing in projects that passed a good audit.",
    trenchExample: "Audit clean by top firm, safe to use.",
    difficulty: "easy",
    distractors: [
      "A price prediction",
      "Community vote",
      "Marketing campaign"
    ]
  },
  {
    id: "easy-328",
    term: "Multisig",
    category: "Security",
    definition: "Wallet that needs multiple approvals before sending funds.",
    useCase: "DAO using multisig for treasury safety.",
    trenchExample: "Multisig protected the funds from single person attack.",
    difficulty: "easy",
    distractors: [
      "Single key wallet",
      "Hot wallet",
      "Trading bot"
    ]
  },
  {
    id: "easy-329",
    term: "Approval",
    category: "Security",
    definition: "Permission given to a smart contract to use your tokens.",
    useCase: "Giving approval to a DEX before swapping.",
    trenchExample: "Gave approval then revoked after use.",
    difficulty: "easy",
    distractors: [
      "A buy order",
      "Wallet password",
      "Seed phrase"
    ]
  },
  {
    id: "easy-330",
    term: "Connect Wallet",
    category: "Infrastructure",
    definition: "Linking your wallet to a website to use dApps.",
    useCase: "Clicking connect wallet on Uniswap.",
    trenchExample: "Connected and signed, hope it's legit.",
    difficulty: "easy",
    distractors: [
      "Sending crypto",
      "Creating wallet",
      "Buying on CEX"
    ]
  },
  {
    id: "easy-331",
    term: "Sign Transaction",
    category: "Security",
    definition: "Approving a blockchain action with your wallet.",
    useCase: "Signing to complete a token swap.",
    trenchExample: "Double checked before signing the transaction.",
    difficulty: "easy",
    distractors: [
      "Typing seed phrase",
      "Entering password",
      "Checking balance"
    ]
  },
  {
    id: "easy-332",
    term: "On-Chain",
    category: "Blockchain",
    definition: "Actions recorded publicly on the blockchain.",
    useCase: "Making trades fully on-chain for transparency.",
    trenchExample: "Everything on-chain, no middlemen.",
    difficulty: "easy",
    distractors: [
      "Off-chain actions",
      "Private records",
      "Email confirmations"
    ]
  },
  {
    id: "easy-333",
    term: "Off-Chain",
    category: "Blockchain",
    definition: "Activities handled outside the main blockchain for speed.",
    useCase: "Using off-chain solutions for faster trading.",
    trenchExample: "Matching happens off-chain, feels faster.",
    difficulty: "easy",
    distractors: [
      "On-chain transactions",
      "Public data",
      "Wallet actions"
    ]
  },
  {
    id: "easy-334",
    term: "Trustless",
    category: "Blockchain",
    definition: "A system where you don't need to trust anyone — code enforces the rules.",
    useCase: "Preferring trustless DeFi over banks.",
    trenchExample: "Trustless is the only way forward.",
    difficulty: "easy",
    distractors: [
      "System that needs trust",
      "Centralized service",
      "Company database"
    ]
  },
  {
    id: "easy-335",
    term: "Permissionless",
    category: "Blockchain",
    definition: "Anyone can use it without needing approval.",
    useCase: "Creating a wallet and using crypto freely.",
    trenchExample: "Permissionless is crypto's biggest strength.",
    difficulty: "easy",
    distractors: [
      "KYC required",
      "Private network",
      "Company approval needed"
    ]
  },
  {
    id: "easy-336",
    term: "Decentralized",
    category: "Blockchain",
    definition: "Controlled by many people worldwide instead of one company.",
    useCase: "Using decentralized apps that can't be shut down easily.",
    trenchExample: "The goal is staying decentralized.",
    difficulty: "easy",
    distractors: [
      "Run by one company",
      "Government controlled",
      "Traditional banking"
    ]
  },
  {
    id: "easy-337",
    term: "Public Key",
    category: "Security",
    definition: "Your shareable address for receiving crypto.",
    useCase: "Sharing your public key to get paid.",
    trenchExample: "Send to my public key only.",
    difficulty: "easy",
    distractors: [
      "Secret private key",
      "Seed phrase",
      "Exchange password"
    ]
  },
  {
    id: "easy-338",
    term: "Address",
    category: "Blockchain",
    definition: "Unique string where crypto is sent and received.",
    useCase: "Pasting an address to receive funds.",
    trenchExample: "Always double check the address before sending.",
    difficulty: "easy",
    distractors: [
      "Private key",
      "Seed phrase",
      "Block number"
    ]
  },
  {
    id: "easy-339",
    term: "Block Explorer",
    category: "Blockchain",
    definition: "Website to search all transactions and blocks.",
    useCase: "Using Etherscan to track your transfer.",
    trenchExample: "Checked on block explorer, confirmed.",
    difficulty: "easy",
    distractors: [
      "Price chart app",
      "Wallet",
      "Trading platform"
    ]
  },
  {
    id: "easy-340",
    term: "Confirmation",
    category: "Blockchain",
    definition: "When the network officially accepts your transaction.",
    useCase: "Waiting for enough confirmations on a big send.",
    trenchExample: "12 confirmations, now it's safe.",
    difficulty: "easy",
    distractors: [
      "Email receipt",
      "Balance update",
      "Trade fill"
    ]
  },
  {
    id: "easy-341",
    term: "Mainnet",
    category: "Blockchain",
    definition: "The live blockchain where real transactions happen.",
    useCase: "Project moving from testnet to mainnet.",
    trenchExample: "Finally on mainnet, real money time.",
    difficulty: "easy",
    distractors: [
      "Test network",
      "Private chain",
      "Simulation"
    ]
  },
  {
    id: "easy-342",
    term: "Testnet",
    category: "Blockchain",
    definition: "Practice network using fake money.",
    useCase: "Testing a dApp safely on testnet.",
    trenchExample: "Got testnet coins from faucet.",
    difficulty: "easy",
    distractors: [
      "Real money network",
      "Security check",
      "Competition"
    ]
  },
  {
    id: "easy-343",
    term: "Layer 2",
    category: "Layer2",
    definition: "Scaling solution built on Ethereum for lower fees.",
    useCase: "Moving to Layer 2 to escape high gas.",
    trenchExample: "Staying on L2, mainnet too expensive.",
    difficulty: "easy",
    distractors: [
      "New coin",
      "Hardware wallet",
      "Stablecoin"
    ]
  },
  {
    id: "easy-344",
    term: "Bridge",
    category: "Layer2",
    definition: "Tool that moves assets between different blockchains.",
    useCase: "Bridging ETH to Arbitrum for cheaper fees.",
    trenchExample: "Bridged my funds, ready to degen.",
    difficulty: "easy",
    distractors: [
      "Wallet app",
      "Trading pair",
      "NFT market"
    ]
  },
  {
    id: "easy-345",
    term: "Arbitrum",
    category: "Layer2",
    definition: "Popular Ethereum Layer 2 with low fees.",
    useCase: "Trading on Arbitrum to save gas.",
    trenchExample: "Arbitrum is my daily driver now.",
    difficulty: "easy",
    distractors: [
      "Memecoin",
      "CEX",
      "Hardware wallet"
    ]
  },
  {
    id: "easy-346",
    term: "Optimism",
    category: "Layer2",
    definition: "Ethereum Layer 2 focused on scalability.",
    useCase: "Using Optimism for affordable NFT mints.",
    trenchExample: "Optimism fees are actually reasonable.",
    difficulty: "easy",
    distractors: [
      "Positive sentiment",
      "Token name",
      "Governance vote"
    ]
  },
  {
    id: "easy-347",
    term: "Base",
    category: "Layer2",
    definition: "Coinbase's Layer 2 chain built for easy adoption.",
    useCase: "Bridging to Base for low-cost activity.",
    trenchExample: "Base fees so low I'm aping everything.",
    difficulty: "easy",
    distractors: [
      "Stablecoin",
      "Wallet brand",
      "Memecoin"
    ]
  },
  {
    id: "easy-348",
    term: "Polygon",
    category: "Layer2",
    definition: "Ethereum scaling solution known for speed and low cost.",
    useCase: "Using Polygon for small daily transactions.",
    trenchExample: "Polygon still great for cheap moves.",
    difficulty: "easy",
    distractors: [
      "Layer 1 chain",
      "CEX feature",
      "Hardware device"
    ]
  },
  {
    id: "easy-349",
    term: "Solana",
    category: "Blockchain",
    definition: "High-speed blockchain with very low transaction fees.",
    useCase: "Trading memecoins fast on Solana.",
    trenchExample: "Solana transactions are instant, love it.",
    difficulty: "easy",
    distractors: [
      "Stablecoin",
      "NFT collection",
      "Wallet app"
    ]
  },
  {
    id: "easy-350",
    term: "Gas Fee",
    category: "DeFi",
    definition: "The small cost paid to process transactions on the blockchain.",
    useCase: "Paying gas to make your swap go through faster.",
    trenchExample: "Gas fees ate my profit again on Ethereum.",
    difficulty: "easy",
    distractors: [
      "Exchange trading fee",
      "Wallet subscription",
      "Price difference on swap"
    ]
  },
    {
    id: "easy-351",
    term: "Volatility",
    category: "Market",
    definition: "How much and how fast the price of crypto moves up and down.",
    useCase: "Being ready for high volatility when trading memecoins.",
    trenchExample: "This coin has insane volatility, up 100% then down 70% in one day.",
    difficulty: "easy",
    distractors: [
      "A stable price that never changes",
      "The total number of coins available",
      "A type of wallet security"
    ]
  },
  {
    id: "easy-352",
    term: "Market Cap",
    category: "Market",
    definition: "The total value of all coins of a cryptocurrency in circulation.",
    useCase: "Comparing Bitcoin's huge market cap to smaller altcoins.",
    trenchExample: "Tiny market cap, this could 100x easily.",
    difficulty: "easy",
    distractors: [
      "The price of one single coin",
      "Daily trading volume",
      "Number of people holding the coin"
    ]
  },
  {
    id: "easy-353",
    term: "Token",
    category: "Tokenomics",
    definition: "A digital asset on a blockchain that can represent value or utility.",
    useCase: "Buying governance tokens to vote in a DAO.",
    trenchExample: "This utility token actually has real use cases.",
    difficulty: "easy",
    distractors: [
      "A physical metal coin",
      "A normal bank note",
      "A stock in a company"
    ]
  },
  {
    id: "easy-354",
    term: "Coin",
    category: "Tokenomics",
    definition: "A cryptocurrency that has its own independent blockchain.",
    useCase: "Calling Bitcoin a coin because it has its own chain.",
    trenchExample: "BTC is the original coin, everything else is a token.",
    difficulty: "easy",
    distractors: [
      "Any digital asset on any chain",
      "A type of NFT",
      "A stablecoin only"
    ]
  },
  {
    id: "easy-355",
    term: "Hardware Wallet",
    category: "Security",
    definition: "A physical device that stores your crypto keys offline for safety.",
    useCase: "Moving large holdings to a hardware wallet.",
    trenchExample: "Finally got my hardware wallet, big bags going cold.",
    difficulty: "easy",
    distractors: [
      "Software wallet on your phone",
      "A centralized exchange account",
      "A paper with your seed phrase"
    ]
  },
  {
    id: "easy-356",
    term: "Ledger",
    category: "Security",
    definition: "A popular brand of hardware wallets.",
    useCase: "Setting up a Ledger Nano to secure your portfolio.",
    trenchExample: "All my ETH now on Ledger, sleeping better.",
    difficulty: "easy",
    distractors: [
      "A blockchain network",
      "A memecoin",
      "A decentralized exchange"
    ]
  },
  {
    id: "easy-357",
    term: "Trezor",
    category: "Security",
    definition: "Another popular hardware wallet brand.",
    useCase: "Using Trezor for signing large transactions safely.",
    trenchExample: "Trezor just saved me from a bad signature.",
    difficulty: "easy",
    distractors: [
      "A Layer 2 solution",
      "A stablecoin",
      "An NFT marketplace"
    ]
  },
  {
    id: "easy-358",
    term: "Metamask",
    category: "Infrastructure",
    definition: "A popular browser wallet for connecting to Web3 apps.",
    useCase: "Installing Metamask to start using DEXes and dApps.",
    trenchExample: "Metamask popped up again, always check the details.",
    difficulty: "easy",
    distractors: [
      "A hardware wallet",
      "A centralized exchange",
      "An NFT collection"
    ]
  },
  {
    id: "easy-359",
    term: "Coinbase Wallet",
    category: "Infrastructure",
    definition: "Mobile wallet made by Coinbase for easy Web3 access.",
    useCase: "Using Coinbase Wallet on mobile for on-the-go trading.",
    trenchExample: "Coinbase Wallet makes mobile degenning simple.",
    difficulty: "easy",
    distractors: [
      "The Coinbase trading exchange",
      "A cold storage device",
      "A Layer 2 blockchain"
    ]
  },
  {
    id: "easy-360",
    term: "Connect Wallet",
    category: "Infrastructure",
    definition: "Linking your crypto wallet to a website or dApp.",
    useCase: "Clicking connect wallet to start using a new platform.",
    trenchExample: "Connected wallet and signed the tx carefully.",
    difficulty: "easy",
    distractors: [
      "Sending crypto to someone",
      "Creating a new wallet",
      "Buying on a CEX"
    ]
  },
  {
    id: "easy-361",
    term: "Sign Transaction",
    category: "Security",
    definition: "Approving a blockchain action using your wallet.",
    useCase: "Signing to swap tokens or mint an NFT.",
    trenchExample: "Always read what you sign, almost got drained.",
    difficulty: "easy",
    distractors: [
      "Typing your seed phrase",
      "Entering exchange password",
      "Checking your balance"
    ]
  },
  {
    id: "easy-362",
    term: "Revoke",
    category: "Security",
    definition: "Removing permissions you gave to smart contracts.",
    useCase: "Revoking approvals after using DeFi apps.",
    trenchExample: "Revoked all approvals, wallet feels fresh again.",
    difficulty: "easy",
    distractors: [
      "Giving new permissions",
      "Signing a new transaction",
      "Creating a wallet backup"
    ]
  },
  {
    id: "easy-363",
    term: "Phishing",
    category: "Security",
    definition: "Fake websites or messages trying to steal your wallet info.",
    useCase: "Spotting a phishing site pretending to be Opensea.",
    trenchExample: "Almost clicked a phishing link, stay safe frens.",
    difficulty: "easy",
    distractors: [
      "A real support message",
      "An official airdrop",
      "A community giveaway"
    ]
  },
  {
    id: "easy-364",
    term: "Drainer",
    category: "Security",
    definition: "Malicious contract that steals funds when you connect your wallet.",
    useCase: "Avoiding unknown dApps to prevent drainer attacks.",
    trenchExample: "Lost 1 ETH to a drainer last month, never again.",
    difficulty: "easy",
    distractors: [
      "A legitimate yield farm",
      "A hardware wallet",
      "A safe NFT mint"
    ]
  },
  {
    id: "easy-365",
    term: "Seed Phrase",
    category: "Security",
    definition: "12 or 24 words that can recover your entire wallet.",
    useCase: "Writing down your seed phrase and storing it safely.",
    trenchExample: "Lost my seed phrase once, never making that mistake again.",
    difficulty: "easy",
    distractors: [
      "Your exchange login password",
      "A public wallet address",
      "A transaction receipt"
    ]
  },
  {
    id: "easy-366",
    term: "Private Key",
    category: "Security",
    definition: "Secret code that controls your wallet and lets you spend crypto.",
    useCase: "Never sharing your private key with anyone.",
    trenchExample: "If they ask for private key, it's a scam.",
    difficulty: "easy",
    distractors: [
      "Your public wallet address",
      "Recovery email code",
      "Wallet app password"
    ]
  },
  {
    id: "easy-367",
    term: "Public Key",
    category: "Security",
    definition: "Your shareable wallet address for receiving crypto.",
    useCase: "Giving your public key to friends for payments.",
    trenchExample: "Send it here to my public key.",
    difficulty: "easy",
    distractors: [
      "Your secret private key",
      "Seed phrase words",
      "Exchange 2FA code"
    ]
  },
  {
    id: "easy-368",
    term: "Cold Wallet",
    category: "Security",
    definition: "Offline wallet for maximum security on large amounts.",
    useCase: "Moving big bags into cold storage.",
    trenchExample: "Everything over 1 ETH now in cold wallet.",
    difficulty: "easy",
    distractors: [
      "Internet connected wallet",
      "Exchange account",
      "Mobile hot wallet"
    ]
  },
  {
    id: "easy-369",
    term: "Hot Wallet",
    category: "Security",
    definition: "Online wallet used for daily transactions and DeFi.",
    useCase: "Keeping small amounts in a hot wallet for trading.",
    trenchExample: "Only gamble money in my hot wallet.",
    difficulty: "easy",
    distractors: [
      "Offline secure storage",
      "Paper backup",
      "Hardware device"
    ]
  },
  {
    id: "easy-370",
    term: "Wallet",
    category: "Security",
    definition: "App or device where you store and manage your crypto.",
    useCase: "Downloading a wallet to start your crypto journey.",
    trenchExample: "New wallet set up, ready to receive my first crypto.",
    difficulty: "easy",
    distractors: [
      "A physical metal coin",
      "A traditional bank account",
      "Automatic trading software"
    ]
  },
  {
    id: "easy-371",
    term: "2FA",
    category: "Security",
    definition: "Extra security step requiring a second code to log in.",
    useCase: "Enabling 2FA on your exchange and wallet accounts.",
    trenchExample: "2FA everywhere after seeing all these hacks.",
    difficulty: "easy",
    distractors: [
      "A type of crypto wallet",
      "A seed phrase",
      "Gas fee setting"
    ]
  },
  {
    id: "easy-372",
    term: "Scam",
    category: "Security",
    definition: "Fraudulent project or offer designed to steal money.",
    useCase: "Avoiding obvious scam tokens with fake promises.",
    trenchExample: "This giveaway is a scam, don't connect.",
    difficulty: "easy",
    distractors: [
      "A legitimate new project",
      "Real community airdrop",
      "Trusted platform"
    ]
  },
  {
    id: "easy-373",
    term: "Audit",
    category: "Security",
    definition: "Expert review of smart contract code for bugs.",
    useCase: "Checking if a project has a recent audit.",
    trenchExample: "Audit passed, feels safer to use now.",
    difficulty: "easy",
    distractors: [
      "A price prediction post",
      "Community poll",
      "Marketing campaign"
    ]
  },
  {
    id: "easy-374",
    term: "Multisig",
    category: "Security",
    definition: "Wallet requiring multiple signatures for transactions.",
    useCase: "Using multisig for team or DAO funds.",
    trenchExample: "DAO treasury is multisig, much safer.",
    difficulty: "easy",
    distractors: [
      "Single signature wallet",
      "Hot mobile wallet",
      "Trading bot"
    ]
  },
  {
    id: "easy-375",
    term: "KYC",
    category: "Exchange",
    definition: "Identity verification process on centralized exchanges.",
    useCase: "Completing KYC to increase withdrawal limits.",
    trenchExample: "Did KYC so I can withdraw bigger amounts.",
    difficulty: "easy",
    distractors: [
      "Free token claim",
      "Blockchain transaction",
      "Governance vote"
    ]
  },
  {
    id: "easy-376",
    term: "CEX",
    category: "Exchange",
    definition: "Centralized exchange where you trade with an account.",
    useCase: "Buying crypto with bank transfer on a CEX.",
    trenchExample: "Withdrew everything from CEX to my wallet.",
    difficulty: "easy",
    distractors: [
      "Fully decentralized exchange",
      "NFT only platform",
      "Mobile game"
    ]
  },
  {
    id: "easy-377",
    term: "DEX",
    category: "DeFi",
    definition: "Decentralized exchange for trading without accounts.",
    useCase: "Swapping tokens on a DEX using your wallet.",
    trenchExample: "Love trading on DEX, no KYC needed.",
    difficulty: "easy",
    distractors: [
      "Company run exchange",
      "NFT marketplace",
      "Price alert app"
    ]
  },
  {
    id: "easy-378",
    term: "Trading Pair",
    category: "Exchange",
    definition: "Two assets you can swap for each other.",
    useCase: "Trading the ETH/USDC pair.",
    trenchExample: "This new trading pair has crazy volume.",
    difficulty: "easy",
    distractors: [
      "A wallet type",
      "Security setting",
      "Blockchain name"
    ]
  },
  {
    id: "easy-379",
    term: "Spot Trading",
    category: "Exchange",
    definition: "Buying and selling crypto at current prices without leverage.",
    useCase: "Doing spot trading to actually own the coins.",
    trenchExample: "Sticking to spot only, no more futures.",
    difficulty: "easy",
    distractors: [
      "Leverage futures trading",
      "Lending for yield",
      "NFT flipping"
    ]
  },
  {
    id: "easy-380",
    term: "Limit Order",
    category: "Exchange",
    definition: "Order to buy or sell at a specific price you set.",
    useCase: "Placing a limit buy order below current price.",
    trenchExample: "Limit order filled at the perfect dip.",
    difficulty: "easy",
    distractors: [
      "Instant market buy",
      "A scam tactic",
      "Wallet connection"
    ]
  },
  {
    id: "easy-381",
    term: "Stop Loss",
    category: "Exchange",
    definition: "Automatic sell to limit losses if price drops.",
    useCase: "Setting stop loss on a risky position.",
    trenchExample: "Stop loss triggered and saved me from bigger loss.",
    difficulty: "easy",
    distractors: [
      "Guaranteed profit order",
      "Manual sell button",
      "Buy order at higher price"
    ]
  },
  {
    id: "easy-382",
    term: "Take Profit",
    category: "Exchange",
    definition: "Automatic sell when price hits your target.",
    useCase: "Setting take profit at 3x my entry.",
    trenchExample: "Take profit hit, locked in nice gains.",
    difficulty: "easy",
    distractors: [
      "Hold forever strategy",
      "A buy signal",
      "Community event"
    ]
  },
  {
    id: "easy-383",
    term: "Order Book",
    category: "Exchange",
    definition: "Live list of all buy and sell orders.",
    useCase: "Checking order book for support levels.",
    trenchExample: "Order book shows strong buys at this level.",
    difficulty: "easy",
    distractors: [
      "Wallet balance",
      "Blockchain explorer",
      "Telegram group"
    ]
  },
  {
    id: "easy-384",
    term: "Burn",
    category: "Tokenomics",
    definition: "Permanently removing tokens from circulation.",
    useCase: "Project burning tokens after a sale.",
    trenchExample: "Huge burn just happened, supply shrinking.",
    difficulty: "easy",
    distractors: [
      "Creating new tokens",
      "Sending to a friend",
      "Locking for staking"
    ]
  },
  {
    id: "easy-385",
    term: "Mint",
    category: "NFT",
    definition: "Creating a new NFT on the blockchain.",
    useCase: "Minting during a public sale.",
    trenchExample: "Minted my first one, fingers crossed for reveal.",
    difficulty: "easy",
    distractors: [
      "Selling an NFT",
      "Burning a token",
      "Swapping coins"
    ]
  },
  {
    id: "easy-386",
    term: "Airdrop",
    category: "Tokenomics",
    definition: "Free tokens given to users as a reward.",
    useCase: "Claiming an airdrop after using a new dApp.",
    trenchExample: "Claimed the airdrop and made 3k, nice.",
    difficulty: "easy",
    distractors: [
      "Buying at discount",
      "Transfer fee",
      "Token lock"
    ]
  },
  {
    id: "easy-387",
    term: "Rug Pull",
    category: "Security",
    definition: "When creators abandon a project and take the money.",
    useCase: "Losing funds after a memecoin team rugged.",
    trenchExample: "Got rugged hard, devs dumped everything.",
    difficulty: "easy",
    distractors: [
      "Big price pump",
      "Community vote success",
      "Technical glitch"
    ]
  },
  {
    id: "easy-388",
    term: "Fork",
    category: "Blockchain",
    definition: "When a blockchain splits into two separate versions.",
    useCase: "Receiving coins on both chains after a fork.",
    trenchExample: "Got free coins from the fork, easy money.",
    difficulty: "easy",
    distractors: [
      "Wallet backup method",
      "Fast payment feature",
      "Community poll"
    ]
  },
  {
    id: "easy-389",
    term: "dApp",
    category: "Development",
    definition: "Application that runs on blockchain instead of normal servers.",
    useCase: "Using a dApp like Uniswap or Aave.",
    trenchExample: "This new dApp is actually useful.",
    difficulty: "easy",
    distractors: [
      "Regular mobile app",
      "Centralized website",
      "Hardware device"
    ]
  },
  {
    id: "easy-390",
    term: "Transaction Hash",
    category: "Blockchain",
    definition: "Unique code identifying a specific transaction.",
    useCase: "Sharing tx hash to prove you sent funds.",
    trenchExample: "Sent the transaction hash to support.",
    difficulty: "easy",
    distractors: [
      "Wallet address",
      "Seed phrase",
      "Block number"
    ]
  },
  {
    id: "easy-391",
    term: "Volume",
    category: "Market",
    definition: "Total amount of a coin traded during a period.",
    useCase: "Checking if volume supports a price move.",
    trenchExample: "Volume spiking, something big coming.",
    difficulty: "easy",
    distractors: [
      "Current coin price",
      "Total supply",
      "Number of holders"
    ]
  },
  {
    id: "easy-392",
    term: "Support",
    category: "Market",
    definition: "Price level where buying usually stops a fall.",
    useCase: "Buying at strong support during a dip.",
    trenchExample: "Held support perfectly, bulls winning.",
    difficulty: "easy",
    distractors: [
      "Highest price level",
      "Storage place",
      "Wallet feature"
    ]
  },
  {
    id: "easy-393",
    term: "Resistance",
    category: "Market",
    definition: "Price level where selling often stops a rise.",
    useCase: "Taking profits near resistance.",
    trenchExample: "Bounced off resistance, time to sell some.",
    difficulty: "easy",
    distractors: [
      "Level where price keeps rising",
      "Help chat",
      "Security tool"
    ]
  },
  {
    id: "easy-394",
    term: "Portfolio",
    category: "Market",
    definition: "Collection of all cryptocurrencies you own.",
    useCase: "Tracking your portfolio performance daily.",
    trenchExample: "Portfolio finally green again.",
    difficulty: "easy",
    distractors: [
      "Single coin",
      "Trading plan",
      "Wallet app"
    ]
  },
  {
    id: "easy-395",
    term: "Bull Run",
    category: "Market",
    definition: "Extended period of rising crypto prices.",
    useCase: "Making good profits during a bull run.",
    trenchExample: "Bull run vibes strong this year.",
    difficulty: "easy",
    distractors: [
      "Bear market",
      "Flat market",
      "Short spike"
    ]
  },
  {
    id: "easy-396",
    term: "Crash",
    category: "Market",
    definition: "Sudden sharp drop in crypto prices.",
    useCase: "Holding steady through a market crash.",
    trenchExample: "Survived the crash, buying more now.",
    difficulty: "easy",
    distractors: [
      "Strong rise",
      "Stable period",
      "Small dip"
    ]
  },
  {
    id: "easy-397",
    term: "Recovery",
    category: "Market",
    definition: "Prices starting to rise after a drop.",
    useCase: "Accumulating during early recovery.",
    trenchExample: "Recovery phase starting, get in now.",
    difficulty: "easy",
    distractors: [
      "Market crash",
      "Sideways movement",
      "Selling phase"
    ]
  },
  {
    id: "easy-398",
    term: "Accumulation",
    category: "Market",
    definition: "Quiet buying phase before a big price increase.",
    useCase: "Accumulating during bear market.",
    trenchExample: "Accumulation season = best buying time.",
    difficulty: "easy",
    distractors: [
      "Selling phase",
      "Huge pump",
      "Party event"
    ]
  },
  {
    id: "easy-399",
    term: "Distribution",
    category: "Market",
    definition: "Large holders selling after a price rise.",
    useCase: "Watching for distribution at market tops.",
    trenchExample: "Looks like distribution starting, careful.",
    difficulty: "easy",
    distractors: [
      "Buying phase",
      "Bull signal",
      "Stable time"
    ]
  },
  {
    id: "easy-400",
    term: "Trend",
    category: "Market",
    definition: "General direction of price movement over time.",
    useCase: "Following the current upward trend.",
    trenchExample: "Trend is your friend, riding this wave.",
    difficulty: "easy",
    distractors: [
      "Single price candle",
      "Wallet type",
      "Security setting"
    ]
  },
    {
    id: "easy-401",
    term: "Volatility",
    category: "Market",
    definition: "How wildly and quickly the price of crypto goes up and down.",
    useCase: "Preparing yourself mentally before trading high volatility memecoins.",
    trenchExample: "This chart has crazy volatility, 80% swings in hours.",
    difficulty: "easy",
    distractors: [
      "A price that never moves",
      "The total number of coins",
      "Wallet security level"
    ]
  },
  {
    id: "easy-402",
    term: "ATH",
    category: "Market",
    definition: "All Time High — the highest price a coin has ever reached.",
    useCase: "Celebrating when your coin breaks its previous ATH.",
    trenchExample: "We just hit new ATH, LFG frens!",
    difficulty: "easy",
    distractors: [
      "The lowest price ever",
      "Average price this month",
      "Your personal buy price"
    ]
  },
  {
    id: "easy-403",
    term: "ATL",
    category: "Market",
    definition: "All Time Low — the cheapest price a coin has ever been.",
    useCase: "Buying more when a strong project hits ATL.",
    trenchExample: "Hit ATL again, loading the boat.",
    difficulty: "easy",
    distractors: [
      "The highest price ever",
      "Yesterday's closing price",
      "The price you sold at"
    ]
  },
  {
    id: "easy-404",
    term: "Pump",
    category: "Market",
    definition: "A fast and strong increase in a coin's price.",
    useCase: "Riding a memecoin pump for quick gains.",
    trenchExample: "This coin pumping hard, don't fade it.",
    difficulty: "easy",
    distractors: [
      "A fast price drop",
      "Slow steady growth",
      "Sideways movement"
    ]
  },
  {
    id: "easy-405",
    term: "Dump",
    category: "Market",
    definition: "A fast and heavy drop in a coin's price.",
    useCase: "Watching a coin dump after the hype ends.",
    trenchExample: "Everyone dumping at once, chart is blood red.",
    difficulty: "easy",
    distractors: [
      "Strong price increase",
      "Stable prices",
      "Small normal dip"
    ]
  },
  {
    id: "easy-406",
    term: "Correction",
    category: "Market",
    definition: "A normal price drop after a strong rise.",
    useCase: "Buying the dip during a healthy correction.",
    trenchExample: "This correction is healthy, loading more.",
    difficulty: "easy",
    distractors: [
      "A full market crash",
      "A massive pump",
      "Prices staying flat"
    ]
  },
  {
    id: "easy-407",
    term: "Bear Market",
    category: "Market",
    definition: "A long period when most crypto prices are falling.",
    useCase: "Accumulating coins throughout a bear market.",
    trenchExample: "Bear market is brutal but best time to stack.",
    difficulty: "easy",
    distractors: [
      "Strong rising prices",
      "Very stable prices",
      "Short daily moves"
    ]
  },
  {
    id: "easy-408",
    term: "Bull Market",
    category: "Market",
    definition: "A long period when most crypto prices are rising.",
    useCase: "Making profits across your portfolio in a bull market.",
    trenchExample: "Bull market season is finally here.",
    difficulty: "easy",
    distractors: [
      "Prices falling for months",
      "Quiet sideways market",
      "Right after a crash"
    ]
  },
  {
    id: "easy-409",
    term: "HODL",
    category: "Slang",
    definition: "Holding your crypto long term no matter what the price does.",
    useCase: "Refusing to sell Bitcoin even when it drops 50%.",
    trenchExample: "Down 65% but still HODLing, never selling.",
    difficulty: "easy",
    distractors: [
      "Selling automatically on dips",
      "Daily trading for small profits",
      "Buying more every time it drops"
    ]
  },
  {
    id: "easy-410",
    term: "FOMO",
    category: "Slang",
    definition: "Fear of missing out when prices start pumping fast.",
    useCase: "Buying a coin because everyone else is buying it.",
    trenchExample: "FOMO got me, aped at the top again.",
    difficulty: "easy",
    distractors: [
      "Fear of losing money",
      "Patient waiting for better price",
      "Feeling calm during pumps"
    ]
  },
  {
    id: "easy-411",
    term: "FUD",
    category: "Slang",
    definition: "Fear, uncertainty and doubt spread to make people sell.",
    useCase: "Reading scary news and thinking about selling.",
    trenchExample: "Ignore the FUD, this is just noise.",
    difficulty: "easy",
    distractors: [
      "Positive hype news",
      "Good research",
      "Community excitement"
    ]
  },
  {
    id: "easy-412",
    term: "Diamond Hands",
    category: "Slang",
    definition: "Holding strongly through big price drops.",
    useCase: "Not selling during a 40% crash.",
    trenchExample: "Diamond hands through this dip, not moving.",
    difficulty: "easy",
    distractors: [
      "Quick selling on small gains",
      "Frequent trading",
      "Panic selling"
    ]
  },
  {
    id: "easy-413",
    term: "Paper Hands",
    category: "Slang",
    definition: "Selling too early because of fear.",
    useCase: "Selling after a small 10% drop.",
    trenchExample: "Paper hands sold at -15%, now up 90%.",
    difficulty: "easy",
    distractors: [
      "Strong holding",
      "Buying more on dips",
      "Calm long-term view"
    ]
  },
  {
    id: "easy-414",
    term: "Degen",
    category: "Slang",
    definition: "Someone who takes big risky bets in crypto.",
    useCase: "Going all in on a new memecoin launch.",
    trenchExample: "Full degen mode, 100x or bust.",
    difficulty: "easy",
    distractors: [
      "Safe conservative investor",
      "Bitcoin only holder",
      "Professional advisor"
    ]
  },
  {
    id: "easy-415",
    term: "Alpha",
    category: "Slang",
    definition: "Early information about projects before the public knows.",
    useCase: "Getting early info from a private chat.",
    trenchExample: "Got some real alpha, don't sleep on this.",
    difficulty: "easy",
    distractors: [
      "Public news everyone knows",
      "Old outdated info",
      "Negative rumors"
    ]
  },
  {
    id: "easy-416",
    term: "GM",
    category: "Slang",
    definition: "Good Morning — daily greeting in crypto communities.",
    useCase: "Posting GM to start the day with frens.",
    trenchExample: "GM frens, hope today is green.",
    difficulty: "easy",
    distractors: [
      "A pump signal",
      "Sell warning",
      "Trading code"
    ]
  },
  {
    id: "easy-417",
    term: "LFG",
    category: "Slang",
    definition: "Let's Fucking Go — showing excitement.",
    useCase: "When a big announcement drops.",
    trenchExample: "New partnership, LFG!!!",
    difficulty: "easy",
    distractors: [
      "Time to sell",
      "Calm approach",
      "Taking profits"
    ]
  },
  {
    id: "easy-418",
    term: "WAGMI",
    category: "Slang",
    definition: "We're All Gonna Make It — positive community phrase.",
    useCase: "Motivating others during a market dip.",
    trenchExample: "Bear market now but WAGMI soon.",
    difficulty: "easy",
    distractors: [
      "Market will crash",
      "Sell everything",
      "Only few succeed"
    ]
  },
  {
    id: "easy-419",
    term: "NGMI",
    category: "Slang",
    definition: "Not Gonna Make It — for bad decisions.",
    useCase: "Selling right before a big rally.",
    trenchExample: "Sold the bottom, NGMI.",
    difficulty: "easy",
    distractors: [
      "Strategy for success",
      "About to get rich",
      "Celebrating gains"
    ]
  },
  {
    id: "easy-420",
    term: "Rekt",
    category: "Slang",
    definition: "Getting destroyed financially by a bad trade or crash.",
    useCase: "Buying at the absolute top before a crash.",
    trenchExample: "Got absolutely rekt on that play.",
    difficulty: "easy",
    distractors: [
      "Making huge profits",
      "Recovering losses",
      "Safe portfolio"
    ]
  },
  {
    id: "easy-421",
    term: "Ape",
    category: "Slang",
    definition: "Buying impulsively with little research.",
    useCase: "Aping into a trending token.",
    trenchExample: "Aped hard into this launch.",
    difficulty: "easy",
    distractors: [
      "Careful research",
      "Selling at perfect time",
      "Long term holding"
    ]
  },
  {
    id: "easy-422",
    term: "Whale",
    category: "Market",
    definition: "Someone who owns a very large amount of crypto.",
    useCase: "Watching a whale wallet move millions.",
    trenchExample: "Whale just bought 800 BTC, bullish.",
    difficulty: "easy",
    distractors: [
      "Tiny bag holder",
      "New beginner",
      "Frequent seller"
    ]
  },
  {
    id: "easy-423",
    term: "Memecoin",
    category: "Slang",
    definition: "A joke cryptocurrency based on internet memes.",
    useCase: "Buying a fun dog-themed memecoin.",
    trenchExample: "This new memecoin with the frog is sending.",
    difficulty: "easy",
    distractors: [
      "Serious tech project",
      "Dollar stablecoin",
      "Payment coin"
    ]
  },
  {
    id: "easy-424",
    term: "DYOR",
    category: "Slang",
    definition: "Do Your Own Research before investing.",
    useCase: "Researching a project instead of blindly aping.",
    trenchExample: "Always DYOR, don't trust random CT calls.",
    difficulty: "easy",
    distractors: [
      "Follow influencers blindly",
      "Buy friend tips",
      "Hype only"
    ]
  },
  {
    id: "easy-425",
    term: "DeFi",
    category: "DeFi",
    definition: "Finance on blockchain without banks or middlemen.",
    useCase: "Lending crypto on DeFi platforms to earn yield.",
    trenchExample: "Moved my money to DeFi, better rates than banks.",
    difficulty: "easy",
    distractors: [
      "Company run trading site",
      "Government digital money",
      "Tax software"
    ]
  },
  {
    id: "easy-426",
    term: "NFT",
    category: "NFT",
    definition: "Unique digital item owned on the blockchain.",
    useCase: "Buying an NFT to use as your profile picture.",
    trenchExample: "Just minted my first NFT, in the club now.",
    difficulty: "easy",
    distractors: [
      "Normal copyable photo",
      "Regular cryptocurrency",
      "Digital membership card"
    ]
  },
  {
    id: "easy-427",
    term: "Liquidity Pool",
    category: "DeFi",
    definition: "Tokens locked in a contract so others can trade them.",
    useCase: "Adding tokens to a pool to earn trading fees.",
    trenchExample: "Added to LP, collecting fees while sleeping.",
    difficulty: "easy",
    distractors: [
      "Single coin wallet",
      "Token creator tool",
      "Daily price chart"
    ]
  },
  {
    id: "easy-428",
    term: "Staking",
    category: "DeFi",
    definition: "Locking coins to help the network and earn rewards.",
    useCase: "Staking your tokens to get extra income.",
    trenchExample: "Staking my SOL, earning while I HODL.",
    difficulty: "easy",
    distractors: [
      "Quick selling",
      "Buying more",
      "Cold storage"
    ]
  },
  {
    id: "easy-429",
    term: "Yield",
    category: "DeFi",
    definition: "Earnings you get from lending or providing liquidity.",
    useCase: "Earning 8% yield on your stablecoins.",
    trenchExample: "My yield farm is printing nicely this week.",
    difficulty: "easy",
    distractors: [
      "Price pump",
      "Gas refund",
      "Airdrop"
    ]
  },
  {
    id: "easy-430",
    term: "Slippage",
    category: "DeFi",
    definition: "Getting a different price than expected when swapping.",
    useCase: "Setting higher slippage for volatile trades.",
    trenchExample: "Too much slippage, lost money on that swap.",
    difficulty: "easy",
    distractors: [
      "Gas fee",
      "Staking reward",
      "Phishing"
    ]
  },
  {
    id: "easy-431",
    term: "Impermanent Loss",
    category: "DeFi",
    definition: "Losing some value when providing liquidity due to price changes.",
    useCase: "Checking impermanent loss after price moved a lot.",
    trenchExample: "Impermanent loss hurting but fees are covering it.",
    difficulty: "easy",
    distractors: [
      "Big profit",
      "Network issue",
      "High yield"
    ]
  },
  {
    id: "easy-432",
    term: "APY",
    category: "DeFi",
    definition: "Yearly percentage return you can earn.",
    useCase: "Choosing a pool with 15% APY.",
    trenchExample: "This vault showing 35% APY, tempting.",
    difficulty: "easy",
    distractors: [
      "Current price",
      "Total supply",
      "One-time bonus"
    ]
  },
  {
    id: "easy-433",
    term: "Lending",
    category: "DeFi",
    definition: "Giving your crypto so others can borrow it and you earn interest.",
    useCase: "Lending USDC to earn yield.",
    trenchExample: "Lending my stables again, free money.",
    difficulty: "easy",
    distractors: [
      "Selling coins",
      "Staking",
      "Buying more"
    ]
  },
  {
    id: "easy-434",
    term: "Borrowing",
    category: "DeFi",
    definition: "Taking a loan using your crypto as collateral.",
    useCase: "Borrowing stablecoins against your ETH.",
    trenchExample: "Borrowed against my bag, still HODLing.",
    difficulty: "easy",
    distractors: [
      "Lending out",
      "Bank loan",
      "Staking"
    ]
  },
  {
    id: "easy-435",
    term: "Stablecoin",
    category: "Tokenomics",
    definition: "Crypto that tries to stay worth one dollar.",
    useCase: "Holding stablecoins during market crashes.",
    trenchExample: "Moved to stablecoins waiting for better entries.",
    difficulty: "easy",
    distractors: [
      "Wild price coin",
      "Governance token",
      "Digital art"
    ]
  },
  {
    id: "easy-436",
    term: "USDC",
    category: "Tokenomics",
    definition: "A popular stablecoin backed by real US dollars.",
    useCase: "Using USDC for trading without price swings.",
    trenchExample: "Swapped profits to USDC, safe for now.",
    difficulty: "easy",
    distractors: [
      "Dog memecoin",
      "Layer 2 chain",
      "Wallet brand"
    ]
  },
  {
    id: "easy-437",
    term: "USDT",
    category: "Tokenomics",
    definition: "Tether, the most widely used dollar stablecoin.",
    useCase: "Trading pairs using USDT on exchanges.",
    trenchExample: "Parked in USDT during the dip.",
    difficulty: "easy",
    distractors: [
      "Volatile memecoin",
      "Layer 2",
      "Governance token"
    ]
  },
  {
    id: "easy-438",
    term: "DAI",
    category: "Tokenomics",
    definition: "Decentralized stablecoin made by MakerDAO.",
    useCase: "Using DAI generated from collateral.",
    trenchExample: "Swapped into DAI for stability.",
    difficulty: "easy",
    distractors: [
      "Centralized stablecoin",
      "Memecoin",
      "NFT"
    ]
  },
  {
    id: "easy-439",
    term: "Wrapped Token",
    category: "Tokenomics",
    definition: "A version of a coin made to work on another blockchain.",
    useCase: "Using Wrapped Bitcoin on Ethereum DeFi.",
    trenchExample: "Wrapped my ETH to use on another chain.",
    difficulty: "easy",
    distractors: [
      "New original coin",
      "Stablecoin",
      "NFT"
    ]
  },
  {
    id: "easy-440",
    term: "Floor Price",
    category: "NFT",
    definition: "The lowest price for any NFT in a collection.",
    useCase: "Checking floor price before buying.",
    trenchExample: "Floor price mooning, collection heating up.",
    difficulty: "easy",
    distractors: [
      "Highest sale price",
      "Average price",
      "Creator price"
    ]
  },
  {
    id: "easy-441",
    term: "PFP",
    category: "NFT",
    definition: "Profile picture NFT used as your avatar.",
    useCase: "Setting a cool NFT as your Twitter profile.",
    trenchExample: "New PFP just dropped, flexing hard.",
    difficulty: "easy",
    distractors: [
      "Type of coin",
      "Trading strategy",
      "Blockchain"
    ]
  },
  {
    id: "easy-442",
    term: "Whitelist",
    category: "NFT",
    definition: "Early access list for minting NFTs cheaper.",
    useCase: "Minting on whitelist before public sale.",
    trenchExample: "Made the whitelist, minting cheap.",
    difficulty: "easy",
    distractors: [
      "Banned users list",
      "Price chart",
      "Trader group"
    ]
  },
  {
    id: "easy-443",
    term: "Opensea",
    category: "NFT",
    definition: "Largest marketplace for buying and selling NFTs.",
    useCase: "Browsing collections and buying on Opensea.",
    trenchExample: "Sniped a good one on Opensea.",
    difficulty: "easy",
    distractors: [
      "Token DEX",
      "Mobile wallet",
      "Blockchain"
    ]
  },
  {
    id: "easy-444",
    term: "Uniswap",
    category: "DeFi",
    definition: "Popular decentralized exchange for swapping tokens.",
    useCase: "Swapping ETH for new tokens on Uniswap.",
    trenchExample: "Did another swap on Uniswap.",
    difficulty: "easy",
    distractors: [
      "Centralized exchange",
      "NFT market",
      "Lending protocol"
    ]
  },
  {
    id: "easy-445",
    term: "Airdrop",
    category: "Tokenomics",
    definition: "Free tokens sent to users as promotion.",
    useCase: "Claiming an airdrop after using a dApp.",
    trenchExample: "Claimed that airdrop, turned into nice profit.",
    difficulty: "easy",
    distractors: [
      "Discounted buy",
      "Transfer fee",
      "Token lock"
    ]
  },
  {
    id: "easy-446",
    term: "DAO",
    category: "Governance",
    definition: "Community organization run by token voting.",
    useCase: "Voting on proposals in a DAO.",
    trenchExample: "Voted in the DAO today.",
    difficulty: "easy",
    distractors: [
      "Decentralized exchange",
      "Wallet app",
      "Layer 2 chain"
    ]
  },
  {
    id: "easy-447",
    term: "Proposal",
    category: "Governance",
    definition: "Suggestion for change that DAO members vote on.",
    useCase: "Reading and voting on a new proposal.",
    trenchExample: "Voted yes on the latest proposal.",
    difficulty: "easy",
    distractors: [
      "Price prediction",
      "Token launch",
      "Marketing"
    ]
  },
  {
    id: "easy-448",
    term: "Vote",
    category: "Governance",
    definition: "Using tokens to decide on project changes.",
    useCase: "Voting with governance tokens.",
    trenchExample: "Cast my vote, felt like real power.",
    difficulty: "easy",
    distractors: [
      "Sending transaction",
      "Buying coins",
      "Staking"
    ]
  },
  {
    id: "easy-449",
    term: "Community",
    category: "Governance",
    definition: "Group of people supporting and building a project.",
    useCase: "Joining a project's Discord community.",
    trenchExample: "This community is actually strong.",
    difficulty: "easy",
    distractors: [
      "Type of token",
      "Price chart",
      "Wallet feature"
    ]
  },
  {
    id: "easy-450",
    term: "Web3",
    category: "Infrastructure",
    definition: "New internet where you own your data and assets with wallets.",
    useCase: "Logging in with your wallet instead of password.",
    trenchExample: "Web3 is the future, true ownership.",
    difficulty: "easy",
    distractors: [
      "Programming language",
      "New coin",
      "Old internet"
    ]
  },
    {
    id: "easy-451",
    term: "Block Explorer",
    category: "Blockchain",
    definition: "A website where you can search and view every transaction and block on a blockchain.",
    useCase: "Using Etherscan to check if your sent ETH arrived safely.",
    trenchExample: "Checked the block explorer, tx confirmed in under a minute.",
    difficulty: "easy",
    distractors: [
      "A tool for creating new wallets",
      "A price charting website",
      "Software that mines coins"
    ]
  },
  {
    id: "easy-452",
    term: "Transaction Hash",
    category: "Blockchain",
    definition: "A unique code that identifies your specific transaction on the blockchain.",
    useCase: "Copying the transaction hash to prove you sent money to someone.",
    trenchExample: "Sent the tx hash to the team, still waiting for confirmation.",
    difficulty: "easy",
    distractors: [
      "Your wallet address",
      "Your seed phrase",
      "A block number"
    ]
  },
  {
    id: "easy-453",
    term: "Confirmation",
    category: "Blockchain",
    definition: "When the network officially adds your transaction to the blockchain.",
    useCase: "Waiting for enough confirmations before considering a large transfer complete.",
    trenchExample: "Still waiting for more confirmations, this network is slow today.",
    difficulty: "easy",
    distractors: [
      "An email receipt from the exchange",
      "Your wallet balance updating",
      "A trade being executed"
    ]
  },
  {
    id: "easy-454",
    term: "Mainnet",
    category: "Blockchain",
    definition: "The live version of a blockchain where real money transactions happen.",
    useCase: "Moving from testnet to mainnet when a project officially launches.",
    trenchExample: "Project finally on mainnet, time to ape for real.",
    difficulty: "easy",
    distractors: [
      "A test version of the network",
      "A private company chain",
      "A wallet application"
    ]
  },
  {
    id: "easy-455",
    term: "Testnet",
    category: "Blockchain",
    definition: "A practice version of a blockchain that uses fake money for testing.",
    useCase: "Trying a new dApp safely on testnet before using real funds.",
    trenchExample: "Got testnet ETH from the faucet, playing around safely.",
    difficulty: "easy",
    distractors: [
      "The real money network",
      "A security audit tool",
      "A trading competition"
    ]
  },
  {
    id: "easy-456",
    term: "Node",
    category: "Blockchain",
    definition: "A computer that runs blockchain software and helps keep the network running.",
    useCase: "Running your own node to verify transactions independently.",
    trenchExample: "Finally synced my own node, no more trusting others.",
    difficulty: "easy",
    distractors: [
      "A type of cryptocurrency",
      "A wallet address",
      "A trading order"
    ]
  },
  {
    id: "easy-457",
    term: "Block",
    category: "Blockchain",
    definition: "A bundle of transactions grouped together and added to the blockchain.",
    useCase: "Waiting for your transaction to be included in the next block.",
    trenchExample: "Tx landed in block 1849321, finally confirmed.",
    difficulty: "easy",
    distractors: [
      "A single transaction",
      "A wallet backup",
      "A community chat"
    ]
  },
  {
    id: "easy-458",
    term: "Gas Limit",
    category: "DeFi",
    definition: "The maximum amount of gas you allow for a transaction to complete.",
    useCase: "Increasing gas limit when a complex swap keeps failing.",
    trenchExample: "Raised gas limit and the transaction finally went through.",
    difficulty: "easy",
    distractors: [
      "The exact fee you pay",
      "A price target for selling",
      "Staking reward percentage"
    ]
  },
  {
    id: "easy-459",
    term: "Nonce",
    category: "Blockchain",
    definition: "A unique number used in each transaction to prevent repeats.",
    useCase: "Fixing a nonce error when a transaction gets stuck.",
    trenchExample: "Nonce too low error again, had to cancel and resend.",
    difficulty: "easy",
    distractors: [
      "A type of token",
      "Your wallet password",
      "A seed phrase word"
    ]
  },
  {
    id: "easy-460",
    term: "Block Time",
    category: "Blockchain",
    definition: "The average time it takes to create a new block on the blockchain.",
    useCase: "Comparing fast block time on Solana versus Ethereum.",
    trenchExample: "Block time so fast here, feels almost instant.",
    difficulty: "easy",
    distractors: [
      "Transaction fee amount",
      "Wallet loading time",
      "Airdrop waiting period"
    ]
  },
  {
    id: "easy-461",
    term: "Finality",
    category: "Blockchain",
    definition: "The point when a transaction becomes permanent and cannot be reversed.",
    useCase: "Waiting for finality before considering funds fully received.",
    trenchExample: "Finality reached after 30 seconds, funds are safe.",
    difficulty: "easy",
    distractors: [
      "A pending transaction",
      "Wallet synchronization",
      "A test transaction"
    ]
  },
  {
    id: "easy-462",
    term: "Public Blockchain",
    category: "Blockchain",
    definition: "A blockchain that anyone can read, use, and verify without permission.",
    useCase: "Using Bitcoin or Ethereum because they are public blockchains.",
    trenchExample: "Love how transparent public blockchains are.",
    difficulty: "easy",
    distractors: [
      "A private company database",
      "A permissioned network",
      "A secret server"
    ]
  },
  {
    id: "easy-463",
    term: "Permissionless",
    category: "Blockchain",
    definition: "A system where anyone can participate without needing approval.",
    useCase: "Creating a wallet and sending crypto without forms or permission.",
    trenchExample: "This is why crypto is great — fully permissionless.",
    difficulty: "easy",
    distractors: [
      "A KYC required platform",
      "A private company service",
      "A government controlled chain"
    ]
  },
  {
    id: "easy-464",
    term: "Trustless",
    category: "Blockchain",
    definition: "A system where you don't need to trust any person or company.",
    useCase: "Using DeFi because it's trustless instead of trusting a bank.",
    trenchExample: "Trustless is the only way, code is the law.",
    difficulty: "easy",
    distractors: [
      "A system that requires full trust",
      "A centralized exchange",
      "A company run service"
    ]
  },
  {
    id: "easy-465",
    term: "Decentralized",
    category: "Blockchain",
    definition: "Controlled by many people around the world instead of one company.",
    useCase: "Preferring decentralized apps that can't be shut down easily.",
    trenchExample: "The whole point of crypto is being decentralized.",
    difficulty: "easy",
    distractors: [
      "Run by one big company",
      "Controlled by a government",
      "Traditional banking system"
    ]
  },
  {
    id: "easy-466",
    term: "On-Chain",
    category: "Blockchain",
    definition: "Anything that happens directly on the blockchain and is public.",
    useCase: "Doing swaps on-chain instead of through a company.",
    trenchExample: "Everything on-chain now, full transparency.",
    difficulty: "easy",
    distractors: [
      "Actions done privately",
      "Centralized exchange trades",
      "Data stored on your computer"
    ]
  },
  {
    id: "easy-467",
    term: "Off-Chain",
    category: "Blockchain",
    definition: "Activities handled outside the main blockchain for speed or lower cost.",
    useCase: "Using off-chain solutions for faster NFT trading.",
    trenchExample: "This project does most stuff off-chain, feels smoother.",
    difficulty: "easy",
    distractors: [
      "Regular blockchain transactions",
      "Public visible actions",
      "Using a hardware wallet"
    ]
  },
  {
    id: "easy-468",
    term: "Royalties",
    category: "NFT",
    definition: "Automatic payments to creators when their NFT is resold.",
    useCase: "Receiving royalties every time someone flips your NFT.",
    trenchExample: "Just got paid royalties on that resale, passive income.",
    difficulty: "easy",
    distractors: [
      "One-time minting fee",
      "DEX trading fee",
      "Gas fee"
    ]
  },
  {
    id: "easy-469",
    term: "Rarity",
    category: "NFT",
    definition: "How rare and valuable a specific NFT is inside its collection.",
    useCase: "Checking rarity scores before buying an NFT.",
    trenchExample: "This one has god-tier rarity, worth the price.",
    difficulty: "easy",
    distractors: [
      "The current listed price",
      "How many copies exist",
      "The creator's name"
    ]
  },
  {
    id: "easy-470",
    term: "Reveal",
    category: "NFT",
    definition: "The moment when hidden NFT images are shown after minting.",
    useCase: "Waiting for the reveal of a new collection you minted.",
    trenchExample: "Reveal just dropped and they actually look good.",
    difficulty: "easy",
    distractors: [
      "The minting process",
      "Selling the NFT",
      "Burning tokens"
    ]
  },
  {
    id: "easy-471",
    term: "Trait",
    category: "NFT",
    definition: "A specific visual characteristic of an NFT like clothes or background.",
    useCase: "Hunting for NFTs with rare traits.",
    trenchExample: "Got one with the golden trait, super rare.",
    difficulty: "easy",
    distractors: [
      "A type of coin",
      "A trading pair",
      "A blockchain name"
    ]
  },
  {
    id: "easy-472",
    term: "Collection",
    category: "NFT",
    definition: "A group of NFTs released together under the same project.",
    useCase: "Collecting multiple NFTs from the same collection.",
    trenchExample: "Building a full set from this collection.",
    difficulty: "easy",
    distractors: [
      "A single NFT",
      "A wallet app",
      "A trading strategy"
    ]
  },
  {
    id: "easy-473",
    term: "Floor",
    category: "Slang",
    definition: "Short for floor price — the lowest selling price in an NFT collection.",
    useCase: "Buying NFTs when the floor is low.",
    trenchExample: "Floor still holding, this collection is strong.",
    difficulty: "easy",
    distractors: [
      "The highest price",
      "A big crash",
      "A wallet type"
    ]
  },
  {
    id: "easy-474",
    term: "Ser",
    category: "Slang",
    definition: "Friendly way to address someone as 'sir' in crypto chats.",
    useCase: "Asking a question politely as Ser in Discord.",
    trenchExample: "Ser, when is the next airdrop?",
    difficulty: "easy",
    distractors: [
      "A token name",
      "A market signal",
      "A warning"
    ]
  },
  {
    id: "easy-475",
    term: "Fren",
    category: "Slang",
    definition: "Short for friend, used warmly in crypto communities.",
    useCase: "Thanking a fren for good advice.",
    trenchExample: "Thanks fren, you saved me from that rug.",
    difficulty: "easy",
    distractors: [
      "An enemy",
      "A financial term",
      "A blockchain feature"
    ]
  },
  {
    id: "easy-476",
    term: "Based",
    category: "Slang",
    definition: "Something honest, respectable, or unapologetically good.",
    useCase: "Calling a dev team based when they deliver.",
    trenchExample: "This update is actually based.",
    difficulty: "easy",
    distractors: [
      "A scammy project",
      "Old boring tech",
      "Something weak"
    ]
  },
  {
    id: "easy-477",
    term: "Chad",
    category: "Slang",
    definition: "A confident degen who makes bold winning moves.",
    useCase: "Being called a Chad after a big successful ape.",
    trenchExample: "Chad move buying the dip, now up 4x.",
    difficulty: "easy",
    distractors: [
      "A scared paper hands",
      "A losing trader",
      "Risk-averse person"
    ]
  },
  {
    id: "easy-478",
    term: "Shill",
    category: "Slang",
    definition: "Aggressively promoting a coin or project.",
    useCase: "Seeing someone shill their bags in the chat.",
    trenchExample: "Stop shilling your bags here.",
    difficulty: "easy",
    distractors: [
      "Careful research",
      "Quiet holding",
      "Taking profits calmly"
    ]
  },
  {
    id: "easy-479",
    term: "Bag",
    category: "Slang",
    definition: "The crypto assets you are holding.",
    useCase: "Referring to your Bitcoin stack as your bag.",
    trenchExample: "My bags are heavy but I'm never selling.",
    difficulty: "easy",
    distractors: [
      "A small investment",
      "A type of scam",
      "A trading tool"
    ]
  },
  {
    id: "easy-480",
    term: "Cope",
    category: "Slang",
    definition: "Trying to justify a bad situation.",
    useCase: "Watching someone cope after a big loss.",
    trenchExample: "Heavy cope after that rug pull.",
    difficulty: "easy",
    distractors: [
      "Celebrating a win",
      "Accepting reality",
      "Smart decision"
    ]
  },
  {
    id: "easy-481",
    term: "Few",
    category: "Slang",
    definition: "Short for 'few understand' — insider knowledge.",
    useCase: "Posting 'few' when spotting early alpha.",
    trenchExample: "This narrative is early, few.",
    difficulty: "easy",
    distractors: [
      "Something everyone knows",
      "Obvious information",
      "Common knowledge"
    ]
  },
  {
    id: "easy-482",
    term: "Probably Nothing",
    category: "Slang",
    definition: "Sarcastic way of saying something might be important.",
    useCase: "Posting whale activity with 'probably nothing'.",
    trenchExample: "Big wallet accumulating, probably nothing.",
    difficulty: "easy",
    distractors: [
      "Clear bad news",
      "Obvious sell signal",
      "Definitely major news"
    ]
  },
  {
    id: "easy-483",
    term: "IYKYK",
    category: "Slang",
    definition: "If You Know You Know — for things only insiders understand.",
    useCase: "Sharing subtle alpha with IYKYK.",
    trenchExample: "New meta just dropped, IYKYK.",
    difficulty: "easy",
    distractors: [
      "Something everyone understands",
      "Public information",
      "Beginner warning"
    ]
  },
  {
    id: "easy-484",
    term: "Normie",
    category: "Slang",
    definition: "Someone new to crypto who doesn't understand the culture.",
    useCase: "Explaining basic terms to a normie friend.",
    trenchExample: "Tried explaining gas to my normie friend.",
    difficulty: "easy",
    distractors: [
      "Experienced degen",
      "Crypto whale",
      "Professional trader"
    ]
  },
  {
    id: "easy-485",
    term: "CT",
    category: "Slang",
    definition: "Crypto Twitter — the active crypto community on X.",
    useCase: "Looking for alpha by scrolling CT.",
    trenchExample: "CT is wild today with all these predictions.",
    difficulty: "easy",
    distractors: [
      "A blockchain network",
      "A wallet app",
      "A centralized exchange"
    ]
  },
  {
    id: "easy-486",
    term: "Jeet",
    category: "Slang",
    definition: "Someone who sells too early out of fear.",
    useCase: "Calling someone a jeet after they sell the bottom.",
    trenchExample: "Weak jeet sold at the bottom again.",
    difficulty: "easy",
    distractors: [
      "Diamond hands holder",
      "Big whale",
      "Patient investor"
    ]
  },
  {
    id: "easy-487",
    term: "GN",
    category: "Slang",
    definition: "Good Night — friendly goodbye in crypto chats.",
    useCase: "Posting GN before going to sleep.",
    trenchExample: "GN frens, wake up to green candles.",
    difficulty: "easy",
    distractors: [
      "A sell signal",
      "A token name",
      "A trading strategy"
    ]
  },
  {
    id: "easy-488",
    term: "Wen Moon",
    category: "Slang",
    definition: "Meme way of asking when a coin will go to the moon.",
    useCase: "Asking wen moon while waiting for a pump.",
    trenchExample: "Wen moon ser? Been holding forever.",
    difficulty: "easy",
    distractors: [
      "A timing strategy",
      "A new blockchain",
      "A stablecoin"
    ]
  },
  {
    id: "easy-489",
    term: "Maxi",
    category: "Slang",
    definition: "Someone who believes their coin is the best and others are inferior.",
    useCase: "Debating with a Bitcoin Maxi.",
    trenchExample: "ETH maxi coping hard right now.",
    difficulty: "easy",
    distractors: [
      "Diversified investor",
      "Beginner",
      "Degen gambler"
    ]
  },
  {
    id: "easy-490",
    term: "Hack",
    category: "Security",
    definition: "When attackers steal funds from a project or wallet.",
    useCase: "Reading about the latest protocol hack.",
    trenchExample: "Another hack, revoke approvals immediately.",
    difficulty: "easy",
    distractors: [
      "Successful launch",
      "Big airdrop",
      "Price pump"
    ]
  },
  {
    id: "easy-491",
    term: "Exploit",
    category: "Security",
    definition: "Using a bug in code to steal funds.",
    useCase: "A project losing money due to a smart contract exploit.",
    trenchExample: "They exploited it in seconds, funds gone.",
    difficulty: "easy",
    distractors: [
      "New feature",
      "Normal update",
      "Marketing campaign"
    ]
  },
  {
    id: "easy-492",
    term: "Audit",
    category: "Security",
    definition: "Professional security check of smart contract code.",
    useCase: "Only using projects that passed a reputable audit.",
    trenchExample: "Audit came back clean, safe to ape.",
    difficulty: "easy",
    distractors: [
      "Price prediction",
      "Community vote",
      "Marketing post"
    ]
  },
  {
    id: "easy-493",
    term: "Multisig",
    category: "Security",
    definition: "Wallet that needs multiple approvals to send funds.",
    useCase: "DAO using multisig for treasury safety.",
    trenchExample: "Multisig saved the funds from a rogue member.",
    difficulty: "easy",
    distractors: [
      "Single key wallet",
      "Hot wallet",
      "Trading bot"
    ]
  },
  {
    id: "easy-494",
    term: "Approval",
    category: "Security",
    definition: "Permission given to a contract to spend your tokens.",
    useCase: "Giving approval to a DEX before swapping.",
    trenchExample: "Gave approval then revoked right after.",
    difficulty: "easy",
    distractors: [
      "A buy order",
      "Wallet password",
      "Seed phrase"
    ]
  },
  {
    id: "easy-495",
    term: "Bank Run",
    category: "Market",
    definition: "When many people withdraw funds at once from a platform.",
    useCase: "Seeing a bank run start on a lending protocol.",
    trenchExample: "Bank run in progress, get your money out.",
    difficulty: "easy",
    distractors: [
      "Massive deposits",
      "Bull market rally",
      "Stable period"
    ]
  },
  {
    id: "easy-496",
    term: "Depeg",
    category: "Market",
    definition: "When a stablecoin loses its $1 peg.",
    useCase: "Watching a stablecoin depeg during panic.",
    trenchExample: "Stablecoin depegged, total chaos.",
    difficulty: "easy",
    distractors: [
      "Price increase",
      "Successful launch",
      "New partnership"
    ]
  },
  {
    id: "easy-497",
    term: "Liquidity Crisis",
    category: "Market",
    definition: "When there aren't enough buyers or sellers, causing big price swings.",
    useCase: "Seeing wild price moves during low liquidity.",
    trenchExample: "Liquidity crisis, massive wicks everywhere.",
    difficulty: "easy",
    distractors: [
      "High volume period",
      "Stable prices",
      "Bull market"
    ]
  },
  {
    id: "easy-498",
    term: "Emission",
    category: "Tokenomics",
    definition: "The rate at which new tokens are released.",
    useCase: "Checking a project's token emission schedule.",
    trenchExample: "High emission coming, selling pressure soon.",
    difficulty: "easy",
    distractors: [
      "One-time mint",
      "Token burn",
      "Trading fee"
    ]
  },
  {
    id: "easy-499",
    term: "Vesting",
    category: "Tokenomics",
    definition: "Gradual unlocking of tokens over time.",
    useCase: "Waiting for team tokens to vest before possible sells.",
    trenchExample: "Team vesting ends soon, watch for dumps.",
    difficulty: "easy",
    distractors: [
      "Instant unlock",
      "Staking reward",
      "Liquidity add"
    ]
  },
  {
    id: "easy-500",
    term: "Allocation",
    category: "Tokenomics",
    definition: "How tokens are distributed between team, investors, and community.",
    useCase: "Reviewing token allocation before investing.",
    trenchExample: "Team allocation only 10%, looks fair.",
    difficulty: "easy",
    distractors: [
      "Current market price",
      "Daily trading volume",
      "Gas fee amount"
    ]
  }
];