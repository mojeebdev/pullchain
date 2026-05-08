export type Difficulty = 'medium';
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
export const mediumWords: Word[] = [
  {
    id: "medium-001",
    term: "AMM",
    category: "DeFi",
    definition: "Software that automatically sets token prices using a math formula instead of matching buyers and sellers. Liquidity providers add equal values of two tokens into a pool, and the ratio between them decides the price.",
    useCase: "Swapping ETH for USDC on Uniswap where the AMM instantly gives you a price from the pool.",
    trenchExample: "Just swapped on this new AMM, slippage was brutal because liquidity is still thin.",
    difficulty: "medium",
    distractors: [
      "A protocol that uses price oracles to match buy and sell orders directly",
      "A DEX that routes trades across multiple centralized order books",
      "A smart contract that only executes limit orders when prices match"
    ]
  },
  {
    id: "medium-002",
    term: "Impermanent Loss",
    category: "DeFi",
    definition: "The temporary loss in value you experience when providing liquidity to a pool compared to just holding the tokens. It happens when the price of one token changes a lot relative to the other.",
    useCase: "Providing ETH and USDC to a Uniswap pool and seeing less value after ETH pumps 50%.",
    trenchExample: "Impermanent loss ate 12% of my LP position but the trading fees are finally making up for it.",
    difficulty: "medium",
    distractors: [
      "The permanent loss when one token in the pool goes to zero",
      "A fee charged by the DEX when you remove liquidity",
      "The difference in price between two pools on different chains"
    ]
  },
  {
    id: "medium-003",
    term: "Flash Loan",
    category: "DeFi",
    definition: "A loan you borrow and repay in the same blockchain transaction. If you don't repay it, the whole transaction gets reversed.",
    useCase: "Borrowing millions of USDC on Aave without collateral to arbitrage a price difference and repay instantly.",
    trenchExample: "Used a flash loan to arb the price gap between two DEXes, made 0.8 ETH in one tx.",
    difficulty: "medium",
    distractors: [
      "A very fast loan from a centralized exchange with low interest",
      "Borrowing against your NFT as collateral for 24 hours",
      "A loan that automatically liquidates if price moves against you"
    ]
  },
  {
    id: "medium-004",
    term: "Liquidation",
    category: "DeFi",
    definition: "When a borrowing position gets automatically closed because the collateral value dropped too much. The liquidator buys the collateral at a discount.",
    useCase: "Getting liquidated on Aave after ETH dropped and my health factor went below 1.",
    trenchExample: "My position just got liquidated, lost 18% extra to the liquidator. Pain.",
    difficulty: "medium",
    distractors: [
      "Selling your collateral manually when price goes up",
      "A reward you get for providing liquidity over time",
      "The process of claiming yield rewards from a pool"
    ]
  },
  {
    id: "medium-005",
    term: "TVL",
    category: "DeFi",
    definition: "Total Value Locked. The total amount of money currently deposited in a DeFi protocol.",
    useCase: "Checking TVL on DefiLlama to see if a new protocol is gaining or losing trust.",
    trenchExample: "This protocol hit 450M TVL in 3 days, either mooning or about to get rugged.",
    difficulty: "medium",
    distractors: [
      "The total market cap of all tokens in a pool",
      "The daily trading volume on a DEX",
      "The amount of fees collected by the protocol this month"
    ]
  },
  {
    id: "medium-006",
    term: "Yield Farming",
    category: "DeFi",
    definition: "Moving your crypto between different DeFi protocols to chase the highest rewards.",
    useCase: "Staking LP tokens across multiple farms to maximize APY.",
    trenchExample: "Chasing yields again, moved my LP from protocol A to B for 42% APY.",
    difficulty: "medium",
    distractors: [
      "Holding one coin long term for price appreciation",
      "Providing liquidity to only one pool permanently",
      "Lending on a single platform without moving"
    ]
  },
  {
    id: "medium-007",
    term: "ERC-20",
    category: "Protocol",
    definition: "The standard for fungible tokens on Ethereum. It defines how tokens can be transferred and how balances are tracked.",
    useCase: "Using USDC, UNI, or any standard token that works with wallets and DEXes.",
    trenchExample: "This new token isn't even proper ERC-20, transfer keeps failing.",
    difficulty: "medium",
    distractors: [
      "A standard specifically for NFTs",
      "A standard for cross-chain messaging",
      "A standard for gasless transactions"
    ]
  },
  {
    id: "medium-008",
    term: "Mempool",
    category: "Blockchain",
    definition: "The waiting area where pending transactions sit before being added to a block.",
    useCase: "Monitoring the mempool to spot large whale transactions or MEV opportunities.",
    trenchExample: "Mempool is full of big buys, something is cooking.",
    difficulty: "medium",
    distractors: [
      "The list of all confirmed blocks",
      "A private channel for validators only",
      "The storage where wallet addresses are kept"
    ]
  },
  {
    id: "medium-009",
    term: "Reorg",
    category: "Blockchain",
    definition: "When the blockchain temporarily changes its recent history because a different chain of blocks became longer.",
    useCase: "Seeing your recent transaction get removed during a reorg.",
    trenchExample: "Just got reorged, my tx disappeared for a minute.",
    difficulty: "medium",
    distractors: [
      "A permanent fork that creates two chains",
      "When validators go offline",
      "A network upgrade that changes rules"
    ]
  },
  {
    id: "medium-010",
    term: "Finality",
    category: "Blockchain",
    definition: "The guarantee that a block and its transactions will not be reversed.",
    useCase: "Waiting for economic finality on Ethereum before considering a large transfer safe.",
    trenchExample: "Still waiting for proper finality on this L2 before I relax.",
    difficulty: "medium",
    distractors: [
      "The time it takes for a transaction to appear",
      "The speed at which new blocks are created",
      "The process of broadcasting a transaction"
    ]
  },
  {
    id: "medium-011",
    term: "Health Factor",
    category: "DeFi",
    definition: "A number that shows how safe your borrowing position is. If it drops below 1, you get liquidated.",
    useCase: "Monitoring health factor on Aave while using ETH as collateral.",
    trenchExample: "My health factor is at 1.12, one more dip and I'm liquidated.",
    difficulty: "medium",
    distractors: [
      "The percentage of yield you earn on supplied assets",
      "The ratio of your collateral to total DeFi TVL",
      "The gas cost multiplier for your transaction"
    ]
  },
  {
    id: "medium-012",
    term: "Funding Rate",
    category: "Market",
    definition: "A periodic payment between long and short traders on perpetual futures contracts.",
    useCase: "Receiving funding payments every 8 hours while holding a long position on Binance.",
    trenchExample: "Funding rate is heavily positive, longs are getting paid nicely.",
    difficulty: "medium",
    distractors: [
      "The daily interest rate on spot margin trading",
      "The fee for opening a new futures position",
      "The reward for providing liquidity on a DEX"
    ]
  },
  {
    id: "medium-013",
    term: "ERC-721",
    category: "Protocol",
    definition: "The standard for non-fungible tokens on Ethereum. Each token is unique.",
    useCase: "Minting or trading NFTs like CryptoPunks or BAYC.",
    trenchExample: "This collection uses ERC-721, each one is actually unique.",
    difficulty: "medium",
    distractors: [
      "A standard for fungible tokens",
      "A standard for multi-token contracts",
      "A standard for gasless approvals"
    ]
  },
  {
    id: "medium-014",
    term: "Proxy Contract",
    category: "Development",
    definition: "A smart contract that forwards calls to another contract, allowing upgrades without changing the main address.",
    useCase: "Deploying an upgradeable vault using a proxy pattern.",
    trenchExample: "They used a proxy but the implementation is still shit.",
    difficulty: "medium",
    distractors: [
      "A contract that stores all user funds directly",
      "A contract that only handles token transfers",
      "A contract that runs on a different blockchain"
    ]
  },
  {
    id: "medium-015",
    term: "Sequencer",
    category: "Layer2",
    definition: "The component in a rollup that orders transactions and creates new blocks.",
    useCase: "Relying on Arbitrum's sequencer to process your transactions quickly.",
    trenchExample: "Sequencer went down again, all txs are stuck.",
    difficulty: "medium",
    distractors: [
      "The validator who adds blocks on Layer 1",
      "A bot that searches for MEV opportunities",
      "The bridge contract between L1 and L2"
    ]
  },
  {
    id: "medium-016",
    term: "Reentrancy",
    category: "Security",
    definition: "An attack where a malicious contract calls back into the original contract before it finishes updating its state.",
    useCase: "A hacker draining funds from a lending protocol using a reentrancy exploit.",
    trenchExample: "This contract got rekt by reentrancy, they didn't use Checks-Effects-Interactions.",
    difficulty: "medium",
    distractors: [
      "A normal transaction that gets processed twice",
      "When gas runs out during a complex call",
      "A price oracle manipulation attack"
    ]
  },
  {
    id: "medium-017",
    term: "Merkle Tree",
    category: "Cryptography",
    definition: "A data structure that efficiently verifies large sets of data using cryptographic hashes.",
    useCase: "Proving you own a specific NFT in a large collection using a Merkle proof.",
    trenchExample: "Whitelist uses Merkle tree, got my proof and minted successfully.",
    difficulty: "medium",
    distractors: [
      "A type of blockchain consensus algorithm",
      "A method to compress transaction data",
      "A way to encrypt private keys"
    ]
  },
  {
    id: "medium-018",
    term: "Oracle",
    category: "Infrastructure",
    definition: "A service that brings real-world data onto the blockchain.",
    useCase: "Using Chainlink oracle to get the latest ETH price in a smart contract.",
    trenchExample: "Oracle price just updated, my liquidation was close.",
    difficulty: "medium",
    distractors: [
      "A bot that trades on price differences",
      "A validator on Proof of Stake",
      "A sequencer on Layer 2"
    ]
  },
  {
    id: "medium-019",
    term: "Snapshot",
    category: "Governance",
    definition: "An off-chain voting system that uses token balances at a specific block.",
    useCase: "Voting on a proposal in a DAO using Snapshot.",
    trenchExample: "Snapshot vote ending soon, go cast your vote.",
    difficulty: "medium",
    distractors: [
      "On-chain voting that requires gas",
      "A price tracking tool",
      "A liquidity pool analyzer"
    ]
  },
  {
    id: "medium-020",
    term: "veTokenomics",
    category: "Tokenomics",
    definition: "Vote-escrowed tokenomics where users lock tokens for a period to get boosted voting power and rewards.",
    useCase: "Locking CRV for 4 years to get maximum veCRV and higher yields.",
    trenchExample: "Just locked for 4 years, veCRV maxed out.",
    difficulty: "medium",
    distractors: [
      "A token that automatically burns on every transaction",
      "A governance model with no locking required",
      "A system where tokens are vested linearly over time"
    ]
  },
  {
    id: "medium-021",
    term: "MEV",
    category: "Infrastructure",
    definition: "Miner Extractable Value — the profit validators or searchers can make by reordering transactions.",
    useCase: "Searchers using Flashbots to capture MEV on Ethereum.",
    trenchExample: "This sandwich bot just made 0.4 ETH on my swap.",
    difficulty: "medium",
    distractors: [
      "The cost of running a validator node",
      "The reward for staking on Layer 1",
      "The gas fee paid by users"
    ]
  },
  {
    id: "medium-022",
    term: "Rollup",
    category: "Layer2",
    definition: "A Layer 2 scaling solution that posts transaction data to Layer 1 for security.",
    useCase: "Using Arbitrum or Optimism to pay much lower fees than Ethereum mainnet.",
    trenchExample: "Everything moved to rollups now, mainnet is dead for small txs.",
    difficulty: "medium",
    distractors: [
      "A sidechain that has its own consensus",
      "A bridge between two Layer 1 blockchains",
      "A zero-knowledge proof verification system only"
    ]
  },
  {
    id: "medium-023",
    term: "Slashing",
    category: "Consensus",
    definition: "The penalty where validators lose part of their staked tokens for misbehaving.",
    useCase: "A validator getting slashed for being offline too long on Ethereum.",
    trenchExample: "Validator got slashed 1 ETH for double signing.",
    difficulty: "medium",
    distractors: [
      "A reward given to active validators",
      "The process of unstaking tokens",
      "A fee for creating new blocks"
    ]
  },
  {
    id: "medium-024",
    term: "ABI",
    category: "Development",
    definition: "Application Binary Interface — the standard way to interact with smart contracts.",
    useCase: "Using a contract's ABI in your frontend to call its functions.",
    trenchExample: "Wrong ABI loaded, all calls are failing.",
    difficulty: "medium",
    distractors: [
      "A type of token standard",
      "The gas limit for a transaction",
      "A security audit report"
    ]
  },
  {
    id: "medium-025",
    term: "Order Book",
    category: "Exchange",
    definition: "A list of buy and sell orders at different prices for a trading pair.",
    useCase: "Checking the order book depth before placing a large trade on Binance.",
    trenchExample: "Order book is thin on the sell side, easy to push price up.",
    difficulty: "medium",
    distractors: [
      "A pool of tokens used by an AMM",
      "The list of all past trades",
      "A wallet balance overview"
    ]
  },
  {
    id: "medium-026",
    term: "Collateral",
    category: "DeFi",
    definition: "The assets you lock to borrow other assets in DeFi.",
    useCase: "Depositing ETH as collateral to borrow USDC on Aave.",
    trenchExample: "My collateral ratio is getting risky, might add more ETH.",
    difficulty: "medium",
    distractors: [
      "The interest you pay on a loan",
      "The reward for staking",
      "The fee for swapping tokens"
    ]
  },
  {
    id: "medium-027",
    term: "Gnosis Safe",
    category: "Security",
    definition: "A popular multisig wallet used by teams and DAOs for secure fund management.",
    useCase: "Using Gnosis Safe to manage a DAO treasury with multiple signers.",
    trenchExample: "All treasury funds moved to Gnosis Safe, much safer now.",
    difficulty: "medium",
    distractors: [
      "A decentralized exchange aggregator",
      "A yield farming optimizer",
      "A cross-chain bridge protocol"
    ]
  },
  {
    id: "medium-028",
    term: "Bonding Curve",
    category: "Tokenomics",
    definition: "A mathematical formula that automatically sets a token's price based on how many tokens have been sold.",
    useCase: "Buying a new token launch that uses a bonding curve on Friend.tech or Pump.fun.",
    trenchExample: "Bonding curve still early, price rising smoothly.",
    difficulty: "medium",
    distractors: [
      "A chart showing historical price action",
      "A tool for calculating impermanent loss",
      "A mechanism for burning tokens"
    ]
  },
  {
    id: "medium-029",
    term: "Timelock",
    category: "Governance",
    definition: "A delay before certain actions like fund withdrawals or contract upgrades can happen.",
    useCase: "Waiting 48 hours for a timelock to expire before a DAO proposal executes.",
    trenchExample: "Timelock is 3 days, plenty of time to frontrun if needed.",
    difficulty: "medium",
    distractors: [
      "A type of token vesting schedule",
      "An instant execution governance system",
      "A gas optimization technique"
    ]
  },
  {
    id: "medium-030",
    term: "ZK Proof",
    category: "Cryptography",
    definition: "Zero-Knowledge Proof — a way to prove something is true without revealing the actual data.",
    useCase: "Using zk-SNARKs on zkSync to make transactions private and scalable.",
    trenchExample: "This zk proof verification is expensive but worth it for privacy.",
    difficulty: "medium",
    distractors: [
      "A public transaction on Ethereum",
      "A simple digital signature",
      "A method to compress blockchain data"
    ]
  },
  {
    id: "medium-031",
    term: "RPC",
    category: "Infrastructure",
    definition: "Remote Procedure Call — the way your wallet or dApp talks to a blockchain node.",
    useCase: "Switching to a faster RPC provider when Alchemy is lagging.",
    trenchExample: "My RPC is lagging hard, switched to another one.",
    difficulty: "medium",
    distractors: [
      "A type of token standard",
      "A consensus mechanism",
      "A gas fee calculator"
    ]
  },
  {
    id: "medium-032",
    term: "Price Impact",
    category: "DeFi",
    definition: "How much your trade moves the price against you due to low liquidity.",
    useCase: "A large swap causing high price impact on a small liquidity pool.",
    trenchExample: "Price impact was 4.2%, lost a lot on that big swap.",
    difficulty: "medium",
    distractors: [
      "The gas fee for the transaction",
      "The funding rate on perpetuals",
      "The slippage tolerance setting"
    ]
  },
  {
    id: "medium-033",
    term: "Upgradeable Proxy",
    category: "Development",
    definition: "A smart contract pattern that lets developers update the logic without changing the contract address.",
    useCase: "Deploying an upgradeable vault using OpenZeppelin proxy.",
    trenchExample: "They pushed an upgrade through the proxy, hope it's not malicious.",
    difficulty: "medium",
    distractors: [
      "A contract that cannot be changed after deployment",
      "A simple token contract",
      "A multisig wallet"
    ]
  },
  {
    id: "medium-034",
    term: "Fraud Proof",
    category: "Layer2",
    definition: "A mechanism in optimistic rollups that lets anyone challenge incorrect state transitions.",
    useCase: "Submitting a fraud proof during the challenge period on Optimism.",
    trenchExample: "Fraud proof window is 7 days, be careful with withdrawals.",
    difficulty: "medium",
    distractors: [
      "A proof that validates all transactions",
      "A signature from the sequencer",
      "A zero-knowledge proof"
    ]
  },
  {
    id: "medium-035",
    term: "Delegation",
    category: "Governance",
    definition: "Giving your voting power to another address while keeping ownership of your tokens.",
    useCase: "Delegating UNI tokens to a trusted community member.",
    trenchExample: "Delegated my tokens to a based whale.",
    difficulty: "medium",
    distractors: [
      "Transferring tokens permanently",
      "Locking tokens for voting",
      "Staking tokens for yield"
    ]
  },
  {
    id: "medium-036",
    term: "Integer Overflow",
    category: "Security",
    definition: "A bug where a number exceeds its maximum limit and wraps around to a very small number.",
    useCase: "An attacker exploiting integer overflow to mint huge amounts of tokens.",
    trenchExample: "Old contract had integer overflow, they minted billions.",
    difficulty: "medium",
    distractors: [
      "A normal gas calculation error",
      "A price oracle failure",
      "A network congestion issue"
    ]
  },
  {
    id: "medium-037",
    term: "Block Builder",
    category: "Infrastructure",
    definition: "Entities that construct blocks by selecting transactions, often to maximize MEV.",
    useCase: "Using Flashbots relay with professional block builders.",
    trenchExample: "This block builder is dominating, getting all the good bundles.",
    difficulty: "medium",
    distractors: [
      "A regular validator",
      "A transaction sender",
      "A wallet developer"
    ]
  },
  {
    id: "medium-038",
    term: "LMD-GHOST",
    category: "Consensus",
    definition: "The fork choice rule used by Ethereum to decide the correct chain.",
    useCase: "Understanding why Ethereum chose LMD-GHOST for its Proof of Stake.",
    trenchExample: "LMD-GHOST makes reorgs harder but still possible.",
    difficulty: "medium",
    distractors: [
      "A type of zero-knowledge proof",
      "A token vesting mechanism",
      "A Layer 2 scaling solution"
    ]
  },
  {
    id: "medium-039",
    term: "Permit2",
    category: "Protocol",
    definition: "A gasless approval system by Uniswap that allows signature-based approvals.",
    useCase: "Approving tokens on Uniswap without paying gas using Permit2.",
    trenchExample: "Used Permit2, saved 0.002 ETH on approvals.",
    difficulty: "medium",
    distractors: [
      "A new Layer 2 blockchain",
      "A cross-chain bridge",
      "A governance voting tool"
    ]
  },
  {
    id: "medium-040",
    term: "Output Root",
    category: "Layer2",
    definition: "A cryptographic commitment of the Layer 2 state posted to Layer 1.",
    useCase: "Verifying withdrawals using the output root on Optimism.",
    trenchExample: "Output root posted, withdrawal challenge period started.",
    difficulty: "medium",
    distractors: [
      "The root hash of a Merkle tree for transactions",
      "A validator signature",
      "A gas price oracle value"
    ]
  },
  {
    id: "medium-041",
    term: "Access Control",
    category: "Security",
    definition: "Smart contract patterns that restrict who can call certain functions.",
    useCase: "Using OpenZeppelin AccessControl in your contract.",
    trenchExample: "No proper access control, anyone could call admin functions.",
    difficulty: "medium",
    distractors: [
      "A way to control token prices",
      "A liquidity management tool",
      "A user interface component"
    ]
  },
  {
    id: "medium-042",
    term: "Epoch",
    category: "Consensus",
    definition: "A fixed time period in Proof of Stake networks used for validator duties and rewards.",
    useCase: "Checking validator performance per epoch on Ethereum.",
    trenchExample: "Missed attestations last epoch, got penalized.",
    difficulty: "medium",
    distractors: [
      "A token burning schedule",
      "A governance voting round",
      "A liquidity pool rebalancing period"
    ]
  },
  {
    id: "medium-043",
    term: "Calldata",
    category: "Layer2",
    definition: "The data sent along with a transaction, especially used by optimistic rollups to post L2 data to L1.",
    useCase: "Optimism posting compressed calldata to Ethereum.",
    trenchExample: "Calldata costs are killing L2 profitability right now.",
    difficulty: "medium",
    distractors: [
      "A type of token metadata",
      "User wallet address data",
      "Gas price information"
    ]
  },
  {
    id: "medium-044",
    term: "Real Yield",
    category: "Tokenomics",
    definition: "Yield that comes from actual revenue and fees instead of new token emissions.",
    useCase: "Earning real yield from protocol fees on GMX or dYdX.",
    trenchExample: "Finally some real yield, not just inflationary garbage.",
    difficulty: "medium",
    distractors: [
      "Yield from staking new tokens",
      "Airdrop rewards",
      "Price appreciation only"
    ]
  },
  {
    id: "medium-045",
    term: "Gauge",
    category: "Tokenomics",
    definition: "A voting mechanism where users direct emissions to specific liquidity pools.",
    useCase: "Voting with veCRV to direct rewards to your favorite pool on Curve.",
    trenchExample: "Bribing gauges again to boost my LP rewards.",
    difficulty: "medium",
    distractors: [
      "A price chart indicator",
      "A security audit tool",
      "A wallet recovery method"
    ]
  },
  {
    id: "medium-046",
    term: "Bribes",
    category: "Tokenomics",
    definition: "Incentives given to voters to direct gauge votes toward specific pools.",
    useCase: "Offering bribes on platforms like Votium for Curve gauges.",
    trenchExample: "Took some bribes to vote for this pool this epoch.",
    difficulty: "medium",
    distractors: [
      "Gifts to new users",
      "Referral rewards",
      "Airdrop distributions"
    ]
  },
  {
    id: "medium-047",
    term: "Indexers",
    category: "Infrastructure",
    definition: "Services that organize and query blockchain data efficiently.",
    useCase: "Using The Graph indexer to query NFT ownership data.",
    trenchExample: "My subgraph on The Graph indexer is finally syncing properly.",
    difficulty: "medium",
    distractors: [
      "Block builders",
      "Validators",
      "Sequencers"
    ]
  },
  {
    id: "medium-048",
    term: "CREATE2",
    category: "Development",
    definition: "A special opcode that lets you predict a contract's address before deploying it.",
    useCase: "Using CREATE2 for deterministic deployment in upgradeable contracts.",
    trenchExample: "Used CREATE2 so the address is the same on all chains.",
    difficulty: "medium",
    distractors: [
      "A standard token creation method",
      "A gas optimization technique",
      "A signature verification method"
    ]
  },
  {
    id: "medium-049",
    term: "Long",
    category: "Market",
    definition: "A trading position that profits when the price goes up.",
    useCase: "Opening a 10x long on Bitcoin expecting a bull run.",
    trenchExample: "Went long with 20x leverage, praying for the pump.",
    difficulty: "medium",
    distractors: [
      "A position that profits when price goes down",
      "Providing liquidity to a pool",
      "Staking tokens for rewards"
    ]
  },
  {
    id: "medium-050",
    term: "Short",
    category: "Market",
    definition: "A trading position that profits when the price goes down.",
    useCase: "Shorting ETH with leverage during a bear market.",
    trenchExample: "My short is printing, ETH keeps dumping.",
    difficulty: "medium",
    distractors: [
      "A position that profits when price goes up",
      "Lending assets for yield",
      "Buying spot tokens"
    ]
  },
    {
    id: "medium-051",
    term: "Leverage",
    category: "Market",
    definition: "Using borrowed funds to increase the size of your trading position.",
    useCase: "Opening a 20x leveraged long position on ETH perpetuals.",
    trenchExample: "Went 50x leverage on this dip, either 10x or liquidated.",
    difficulty: "medium",
    distractors: [
      "Staking tokens to earn yield",
      "Providing liquidity to an AMM pool",
      "Holding spot tokens without borrowing"
    ]
  },
  {
    id: "medium-052",
    term: "Liquidation Price",
    category: "Market",
    definition: "The price at which your leveraged position gets automatically closed.",
    useCase: "Calculating liquidation price before opening a 10x short.",
    trenchExample: "My liq price is $2,850, one more wick and I'm gone.",
    difficulty: "medium",
    distractors: [
      "The price where you take profit",
      "The entry price of your trade",
      "The average price of the asset"
    ]
  },
  {
    id: "medium-053",
    term: "Utilization Rate",
    category: "DeFi",
    definition: "The percentage of available assets that are currently being borrowed in a lending pool.",
    useCase: "Checking high utilization rate on Aave before supplying more USDC.",
    trenchExample: "Utilization at 92%, borrow APY is looking juicy.",
    difficulty: "medium",
    distractors: [
      "The percentage of tokens you own in a pool",
      "The reward rate for liquidity providers",
      "The gas fee multiplier"
    ]
  },
  {
    id: "medium-054",
    term: "Snapshot Voting",
    category: "Governance",
    definition: "Off-chain voting where your voting power is based on token balance at a specific block.",
    useCase: "Voting on a proposal using Snapshot with your delegated tokens.",
    trenchExample: "Snapshot vote live, go use your ve tokens.",
    difficulty: "medium",
    distractors: [
      "On-chain voting that costs gas",
      "A price oracle update mechanism",
      "A token burning event"
    ]
  },
  {
    id: "medium-055",
    term: "Quorum",
    category: "Governance",
    definition: "The minimum number of votes needed for a proposal to pass.",
    useCase: "A DAO proposal failing because it didn't reach quorum.",
    trenchExample: "Proposal died because quorum wasn't met, weak turnout.",
    difficulty: "medium",
    distractors: [
      "The maximum number of votes allowed",
      "A time delay before voting starts",
      "The reward for voting"
    ]
  },
  {
    id: "medium-056",
    term: "OP Stack",
    category: "Layer2",
    definition: "The open-source tech stack used by Optimism and other compatible rollups.",
    useCase: "Building a new Layer 2 using the OP Stack for fast deployment.",
    trenchExample: "New chain launched on OP Stack, fees looking good.",
    difficulty: "medium",
    distractors: [
      "A new Layer 1 blockchain",
      "A cross-chain messaging protocol",
      "A zero-knowledge rollup framework"
    ]
  },
  {
    id: "medium-057",
    term: "Superchain",
    category: "Layer2",
    definition: "A network of OP Stack chains that share security and can communicate seamlessly.",
    useCase: "Moving assets between Base and other Superchain projects.",
    trenchExample: "Superchain vision is actually happening, bridging feels smooth.",
    difficulty: "medium",
    distractors: [
      "A single high-performance Layer 1",
      "A privacy-focused blockchain",
      "A new token standard"
    ]
  },
  {
    id: "medium-058",
    term: "Bedrock",
    category: "Layer2",
    definition: "The upgraded architecture of the OP Stack that improves security and modularity.",
    useCase: "Upgrading a rollup to Bedrock for better performance.",
    trenchExample: "Finally upgraded to Bedrock, withdrawals are faster now.",
    difficulty: "medium",
    distractors: [
      "A new consensus mechanism",
      "A tokenomics model",
      "A governance framework"
    ]
  },
  {
    id: "medium-059",
    term: "Withdrawal Proof",
    category: "Layer2",
    definition: "Cryptographic proof needed to withdraw funds from a Layer 2 back to Layer 1.",
    useCase: "Submitting a withdrawal proof on Optimism after the challenge period.",
    trenchExample: "Waiting for my withdrawal proof to be verified on L1.",
    difficulty: "medium",
    distractors: [
      "A deposit confirmation",
      "A bridging transaction",
      "A staking receipt"
    ]
  },
  {
    id: "medium-060",
    term: "State Channel",
    category: "Scaling",
    definition: "A technique where two or more parties transact off-chain and only settle the final result on-chain.",
    useCase: "Playing a game or doing many micro-transactions using a state channel.",
    trenchExample: "State channels would solve so many UX problems but nobody uses them.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 rollup solution",
      "A sidechain with its own consensus",
      "A zero-knowledge proof system"
    ]
  },
  {
    id: "medium-061",
    term: "Validium",
    category: "Scaling",
    definition: "A scaling solution that uses zero-knowledge proofs but keeps data off-chain.",
    useCase: "Using a Validium for high-throughput applications that don't need full data availability.",
    trenchExample: "This app uses Validium, super fast but data isn't on-chain.",
    difficulty: "medium",
    distractors: [
      "A full optimistic rollup",
      "A zk-rollup with data on Ethereum",
      "A traditional sidechain"
    ]
  },
  {
    id: "medium-062",
    term: "ECDSA",
    category: "Cryptography",
    definition: "Elliptic Curve Digital Signature Algorithm — the standard used to sign Ethereum transactions.",
    useCase: "Your wallet using ECDSA to sign transactions with your private key.",
    trenchExample: "ECDSA signature looks valid, tx should go through.",
    difficulty: "medium",
    distractors: [
      "A hash function",
      "A zero-knowledge proof",
      "A consensus algorithm"
    ]
  },
  {
    id: "medium-063",
    term: "Hash Function",
    category: "Cryptography",
    definition: "A mathematical function that turns any data into a fixed-length string of characters.",
    useCase: "Using keccak256 hash function in smart contracts for unique identifiers.",
    trenchExample: "Just hashed the input with keccak256, got the expected result.",
    difficulty: "medium",
    distractors: [
      "A digital signature algorithm",
      "A compression method",
      "An encryption system"
    ]
  },
  {
    id: "medium-064",
    term: "Commitment Scheme",
    category: "Cryptography",
    definition: "A way to commit to a value while keeping it hidden until later revealed.",
    useCase: "Using commitments in zero-knowledge proofs or auctions.",
    trenchExample: "Submitted my commitment, reveal phase in 2 days.",
    difficulty: "medium",
    distractors: [
      "A price prediction oracle",
      "A token vesting contract",
      "A liquidity pool formula"
    ]
  },
  {
    id: "medium-065",
    term: "Bug Bounty",
    category: "Security",
    definition: "A reward program that pays hackers who responsibly find and report vulnerabilities.",
    useCase: "Submitting a critical bug to a protocol's bug bounty program.",
    trenchExample: "Found a medium bug, submitted to their Immunefi bounty.",
    difficulty: "medium",
    distractors: [
      "A reward for liquidity providers",
      "An airdrop for early users",
      "A staking incentive program"
    ]
  },
  {
    id: "medium-066",
    term: "Access Control",
    category: "Security",
    definition: "Mechanisms that control who can call specific functions in a smart contract.",
    useCase: "Implementing role-based access control in your contract using OpenZeppelin.",
    trenchExample: "No access control on admin functions, got exploited.",
    difficulty: "medium",
    distractors: [
      "A way to control token prices",
      "A liquidity management tool",
      "A user interface pattern"
    ]
  },
  {
    id: "medium-067",
    term: "Integer Overflow",
    category: "Security",
    definition: "When a number calculation exceeds its maximum limit and wraps around.",
    useCase: "Exploiting an old contract with unchecked integer math.",
    trenchExample: "Classic integer overflow exploit, they minted unlimited tokens.",
    difficulty: "medium",
    distractors: [
      "A gas calculation error",
      "A price oracle failure",
      "Network congestion"
    ]
  },
  {
    id: "medium-068",
    term: "Approval Scam",
    category: "Security",
    definition: "A trick where malicious contracts ask for unlimited token approvals.",
    useCase: "Revoking approvals after using a suspicious dApp.",
    trenchExample: "Never give unlimited approvals, almost got drained again.",
    difficulty: "medium",
    distractors: [
      "A legitimate gas optimization",
      "A normal DEX approval",
      "A wallet connection request"
    ]
  },
  {
    id: "medium-069",
    term: "MEV Bot",
    category: "Infrastructure",
    definition: "Automated software that searches for and exploits Miner Extractable Value opportunities.",
    useCase: "Running a sandwich bot to profit from large DEX trades.",
    trenchExample: "My MEV bot just made 0.6 ETH on that big swap.",
    difficulty: "medium",
    distractors: [
      "A trading bot for spot markets",
      "A yield farming optimizer",
      "A wallet security tool"
    ]
  },
  {
    id: "medium-070",
    term: "Proposer",
    category: "Consensus",
    definition: "The validator chosen to create the next block in Proof of Stake.",
    useCase: "A validator being selected as proposer and earning block rewards.",
    trenchExample: "My node got proposer this epoch, nice reward incoming.",
    difficulty: "medium",
    distractors: [
      "A transaction sender",
      "A DEX liquidity provider",
      "A governance voter"
    ]
  },
  {
    id: "medium-071",
    term: "Relay",
    category: "Infrastructure",
    definition: "A service that connects block builders with proposers in Ethereum's MEV-Boost system.",
    useCase: "Using Flashbots relay to get better block rewards.",
    trenchExample: "Connected to a private relay, getting better MEV.",
    difficulty: "medium",
    distractors: [
      "A cross-chain bridge",
      "A Layer 2 sequencer",
      "A price oracle"
    ]
  },
  {
    id: "medium-072",
    term: "IBC",
    category: "Protocol",
    definition: "Inter-Blockchain Communication — a protocol for sending data and tokens between different blockchains.",
    useCase: "Transferring assets from Cosmos to another IBC-connected chain.",
    trenchExample: "Just bridged via IBC, arrived in 10 seconds.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 scaling solution",
      "A token standard",
      "A governance voting tool"
    ]
  },
  {
    id: "medium-073",
    term: "LayerZero",
    category: "Protocol",
    definition: "An omnichain interoperability protocol that enables messaging between different blockchains.",
    useCase: "Sending a cross-chain message using LayerZero.",
    trenchExample: "Used LayerZero to bridge my NFT to another chain.",
    difficulty: "medium",
    distractors: [
      "A new Layer 2 rollup",
      "A zero-knowledge proof system",
      "A DEX aggregator"
    ]
  },
  {
    id: "medium-074",
    term: "Uniswap V4 Hooks",
    category: "Protocol",
    definition: "Custom code that can run at different points in the swap lifecycle on Uniswap V4.",
    useCase: "Building a custom hook to add dynamic fees or on-chain limit orders.",
    trenchExample: "This V4 hook is actually useful, finally some innovation.",
    difficulty: "medium",
    distractors: [
      "A new token standard",
      "A governance feature",
      "A security tool"
    ]
  },
  {
    id: "medium-075",
    term: "veCRV",
    category: "Tokenomics",
    definition: "Vote-escrowed CRV — locked Curve tokens that give boosted voting power and rewards.",
    useCase: "Locking CRV for 4 years to get maximum veCRV.",
    trenchExample: "Maxed out my veCRV, voting power is insane.",
    difficulty: "medium",
    distractors: [
      "A regular CRV token",
      "A stablecoin on Curve",
      "A liquidity provider token"
    ]
  },
  {
    id: "medium-076",
    term: "Bribe",
    category: "Tokenomics",
    definition: "Incentives offered to voters to direct gauge votes to specific pools.",
    useCase: "Offering or taking bribes on platforms like Votium.",
    trenchExample: "Took a fat bribe to vote for this pool this epoch.",
    difficulty: "medium",
    distractors: [
      "A community airdrop",
      "Referral rewards",
      "Staking incentives"
    ]
  },
  {
    id: "medium-077",
    term: "Epoch",
    category: "Consensus",
    definition: "A fixed time period used for validator duties and reward distribution.",
    useCase: "Checking performance across epochs on a Proof of Stake network.",
    trenchExample: "Missed a few attestations last epoch, got slashed a bit.",
    difficulty: "medium",
    distractors: [
      "A token vesting schedule",
      "A governance proposal round",
      "A liquidity rebalancing period"
    ]
  },
  {
    id: "medium-078",
    term: "Checkpoint",
    category: "Consensus",
    definition: "A verified snapshot of the blockchain state at a certain point.",
    useCase: "Validators signing checkpoints on Polygon or Ethereum.",
    trenchExample: "Checkpoint finalized, state is now secure.",
    difficulty: "medium",
    distractors: [
      "A price snapshot",
      "A user balance check",
      "A transaction receipt"
    ]
  },
  {
    id: "medium-079",
    term: "Nomination",
    category: "Consensus",
    definition: "The process of selecting validators by staking tokens behind them.",
    useCase: "Nominating validators on Polkadot to earn rewards.",
    trenchExample: "Nominated some high performing validators this era.",
    difficulty: "medium",
    distractors: [
      "A governance proposal",
      "A token airdrop",
      "A liquidity provision"
    ]
  },
  {
    id: "medium-080",
    term: "Data Availability",
    category: "Scaling",
    definition: "The guarantee that transaction data is available for anyone to verify the chain.",
    useCase: "Choosing a rollup with strong data availability guarantees.",
    trenchExample: "This chain has weak DA, not fully secure.",
    difficulty: "medium",
    distractors: [
      "Transaction speed",
      "Gas fee level",
      "Privacy level"
    ]
  },
  {
    id: "medium-081",
    term: "Volition",
    category: "Scaling",
    definition: "A hybrid scaling solution that lets users choose between zk-rollup or Validium mode.",
    useCase: "Using Starknet Volition for flexible data availability.",
    trenchExample: "Volition mode is actually smart, best of both worlds.",
    difficulty: "medium",
    distractors: [
      "A new consensus algorithm",
      "A token standard",
      "A governance tool"
    ]
  },
  {
    id: "medium-082",
    term: "Plasma",
    category: "Scaling",
    definition: "An older Layer 2 scaling framework that uses fraud proofs and exits.",
    useCase: "Early Plasma chains before rollups became dominant.",
    trenchExample: "Plasma was ambitious but mass exits were painful.",
    difficulty: "medium",
    distractors: [
      "A modern zk-rollup",
      "An optimistic rollup",
      "A sidechain"
    ]
  },
  {
    id: "medium-083",
    term: "Indexers",
    category: "Infrastructure",
    definition: "Services that organize blockchain data for fast querying.",
    useCase: "Querying NFT ownership data using The Graph.",
    trenchExample: "My subgraph finally synced on the indexer.",
    difficulty: "medium",
    distractors: [
      "Block builders",
      "Validators",
      "Sequencers"
    ]
  },
  {
    id: "medium-084",
    term: "RPC",
    category: "Infrastructure",
    definition: "The method applications use to communicate with blockchain nodes.",
    useCase: "Switching to a better RPC endpoint when the default is slow.",
    trenchExample: "My RPC keeps failing, switched provider.",
    difficulty: "medium",
    distractors: [
      "A token standard",
      "A consensus rule",
      "A gas calculator"
    ]
  },
  {
    id: "medium-085",
    term: "Price Impact",
    category: "DeFi",
    definition: "How much a trade changes the price due to pool size.",
    useCase: "A large trade causing significant price impact on a low-liquidity pool.",
    trenchExample: "Price impact killed my swap, lost 3.8%.",
    difficulty: "medium",
    distractors: [
      "Gas fee",
      "Funding rate",
      "Slippage tolerance"
    ]
  },
  {
    id: "medium-086",
    term: "Long",
    category: "Market",
    definition: "A position that profits when the asset price increases.",
    useCase: "Opening a leveraged long on a perpetual futures contract.",
    trenchExample: "Went long 25x, praying for the pump.",
    difficulty: "medium",
    distractors: [
      "A position that profits when price drops",
      "Providing liquidity",
      "Spot holding"
    ]
  },
  {
    id: "medium-087",
    term: "Short",
    category: "Market",
    definition: "A position that profits when the asset price decreases.",
    useCase: "Shorting an asset with leverage during a downtrend.",
    trenchExample: "My short is printing nicely.",
    difficulty: "medium",
    distractors: [
      "A position that profits when price rises",
      "Lending assets",
      "Spot buying"
    ]
  },
  {
    id: "medium-088",
    term: "Spread",
    category: "Exchange",
    definition: "The difference between the highest buy order and lowest sell order.",
    useCase: "Checking tight spread before executing a large trade.",
    trenchExample: "Spread is wide, be careful with market orders.",
    difficulty: "medium",
    distractors: [
      "The total trading volume",
      "The gas fee",
      "The funding rate"
    ]
  },
  {
    id: "medium-089",
    term: "Depth",
    category: "Exchange",
    definition: "The amount of buy and sell orders available at different price levels.",
    useCase: "Checking order book depth before placing a big order.",
    trenchExample: "Depth is thin above current price, easy to pump.",
    difficulty: "medium",
    distractors: [
      "Wallet balance",
      "Total supply",
      "Market cap"
    ]
  },
  {
    id: "medium-090",
    term: "Market Maker",
    category: "Exchange",
    definition: "An entity that provides liquidity by placing both buy and sell orders.",
    useCase: "Professional market makers providing liquidity on Binance or Uniswap.",
    trenchExample: "Market makers pulling liquidity, chart getting choppy.",
    difficulty: "medium",
    distractors: [
      "A retail trader",
      "A liquidity provider in AMM",
      "A whale holder"
    ]
  },
  {
    id: "medium-091",
    term: "Custody",
    category: "Exchange",
    definition: "The service of securely storing crypto assets on behalf of users.",
    useCase: "Using institutional custody solutions for large holdings.",
    trenchExample: "Moved big bags to custody, no more self-custody risk.",
    difficulty: "medium",
    distractors: [
      "Self-custody in a wallet",
      "A trading strategy",
      "A yield farming protocol"
    ]
  },
  {
    id: "medium-092",
    term: "Listing",
    category: "Exchange",
    definition: "The process of adding a new token to a centralized or decentralized exchange.",
    useCase: "A project getting listed on Binance or Coinbase.",
    trenchExample: "Listing just dropped on Binance, price pumping hard.",
    difficulty: "medium",
    distractors: [
      "A token burn event",
      "A governance proposal",
      "An airdrop"
    ]
  },
  {
    id: "medium-093",
    term: "Perpetuals",
    category: "Market",
    definition: "Futures contracts with no expiry date that use funding rates.",
    useCase: "Trading BTC perpetuals with leverage on Binance or GMX.",
    trenchExample: "My perp position is up 340%, funding is paying me.",
    difficulty: "medium",
    distractors: [
      "Spot trading",
      "Options trading",
      "NFT flipping"
    ]
  },
  {
    id: "medium-094",
    term: "Funding Rate",
    category: "Market",
    definition: "Periodic payments between long and short traders in perpetual contracts.",
    useCase: "Collecting positive funding while holding a long position.",
    trenchExample: "Funding rate heavily positive, longs eating good.",
    difficulty: "medium",
    distractors: [
      "Daily interest on spot margin",
      "Gas fee for trading",
      "Staking reward"
    ]
  },
  {
    id: "medium-095",
    term: "Cross-Chain",
    category: "Protocol",
    definition: "Technology that enables communication and asset transfer between different blockchains.",
    useCase: "Bridging assets using LayerZero or IBC.",
    trenchExample: "Cross-chain tx finally arrived, took 8 minutes.",
    difficulty: "medium",
    distractors: [
      "Layer 2 scaling",
      "On-chain governance",
      "Token staking"
    ]
  },
  {
    id: "medium-096",
    term: "Oracle",
    category: "Infrastructure",
    definition: "Service that feeds real-world data to smart contracts.",
    useCase: "Using Chainlink to get accurate price feeds.",
    trenchExample: "Oracle price manipulated, some positions got liquidated.",
    difficulty: "medium",
    distractors: [
      "A trading bot",
      "A validator",
      "A sequencer"
    ]
  },
  {
    id: "medium-097",
    term: "Mempool",
    category: "Blockchain",
    definition: "The pool of pending transactions waiting to be included in a block.",
    useCase: "Monitoring mempool for large whale movements.",
    trenchExample: "Mempool full of juicy txs, sandwich time.",
    difficulty: "medium",
    distractors: [
      "Confirmed blocks list",
      "Wallet addresses database",
      "Validator set"
    ]
  },
  {
    id: "medium-098",
    term: "Reorg",
    category: "Blockchain",
    definition: "When the chain temporarily reorganizes and changes recent blocks.",
    useCase: "A transaction being removed due to a chain reorg.",
    trenchExample: "Got reorged, my tx vanished for a second.",
    difficulty: "medium",
    distractors: [
      "A permanent hard fork",
      "Network upgrade",
      "Validator downtime"
    ]
  },
  {
    id: "medium-099",
    term: "Genesis Block",
    category: "Blockchain",
    definition: "The very first block in a blockchain's history.",
    useCase: "Looking at Bitcoin's genesis block with the famous message.",
    trenchExample: "Genesis block still the most legendary one.",
    difficulty: "medium",
    distractors: [
      "The latest block",
      "A validator block",
      "A test block"
    ]
  },
  {
    id: "medium-100",
    term: "Uncle Block",
    category: "Blockchain",
    definition: "A valid block that was not included in the main chain but still gets a partial reward.",
    useCase: "Miners earning rewards from uncle blocks in Ethereum's old PoW era.",
    trenchExample: "Got an uncle block reward, small but nice.",
    difficulty: "medium",
    distractors: [
      "A rejected invalid block",
      "A pending transaction",
      "A testnet block"
    ]
  },
  
];