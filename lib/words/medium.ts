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
    {
    id: "medium-101",
    term: "Proof of Stake",
    category: "Consensus",
    definition: "A consensus mechanism where validators are chosen based on how much crypto they have staked as collateral.",
    useCase: "Staking ETH to become a validator and earn rewards on Ethereum.",
    trenchExample: "Just activated my validator, 32 ETH locked in PoS.",
    difficulty: "medium",
    distractors: [
      "A method where miners compete to solve math puzzles",
      "A system where users vote on block validity",
      "A Layer 2 scaling technique"
    ]
  },
  {
    id: "medium-102",
    term: "Proof of Work",
    category: "Consensus",
    definition: "A consensus system where miners compete to solve complex math problems to add new blocks.",
    useCase: "Bitcoin still using Proof of Work to secure its network.",
    trenchExample: "PoW is expensive but it's the most battle-tested security.",
    difficulty: "medium",
    distractors: [
      "Staking-based validator selection",
      "A governance voting system",
      "A zero-knowledge proof method"
    ]
  },
  {
    id: "medium-103",
    term: "Slashing",
    category: "Consensus",
    definition: "The penalty where validators lose part of their staked tokens for breaking network rules.",
    useCase: "A validator getting slashed for signing conflicting blocks.",
    trenchExample: "Validator got slashed 0.5 ETH for being offline too long.",
    difficulty: "medium",
    distractors: [
      "A reward for good performance",
      "The process of unstaking tokens",
      "A fee for creating blocks"
    ]
  },
  {
    id: "medium-104",
    term: "Validator",
    category: "Consensus",
    definition: "A node that participates in block production and voting in Proof of Stake networks.",
    useCase: "Running your own Ethereum validator with 32 ETH staked.",
    trenchExample: "My validator missed some attestations this epoch.",
    difficulty: "medium",
    distractors: [
      "A regular full node that only reads data",
      "A miner using Proof of Work",
      "A transaction broadcaster"
    ]
  },
  {
    id: "medium-105",
    term: "Attestation",
    category: "Consensus",
    definition: "A validator's vote that a block is valid in Proof of Stake.",
    useCase: "Validators making attestations to help finalize blocks on Ethereum.",
    trenchExample: "Missed a few attestations, got a small penalty.",
    difficulty: "medium",
    distractors: [
      "A transaction signature",
      "A governance proposal",
      "A price oracle update"
    ]
  },
  {
    id: "medium-106",
    term: "ZK-Rollup",
    category: "Layer2",
    definition: "A Layer 2 scaling solution that uses zero-knowledge proofs to verify transactions off-chain.",
    useCase: "Using zkSync or Starknet for cheap and private transactions.",
    trenchExample: "Moved to a ZK-rollup, fees are actually usable now.",
    difficulty: "medium",
    distractors: [
      "An optimistic rollup using fraud proofs",
      "A sidechain with its own consensus",
      "A state channel between two users"
    ]
  },
  {
    id: "medium-107",
    term: "Optimistic Rollup",
    category: "Layer2",
    definition: "A Layer 2 that assumes transactions are valid by default and uses fraud proofs for disputes.",
    useCase: "Using Arbitrum or Optimism for lower fees with a challenge period.",
    trenchExample: "Optimistic rollup withdrawal takes 7 days because of the challenge period.",
    difficulty: "medium",
    distractors: [
      "A zero-knowledge rollup",
      "A sidechain",
      "A plasma chain"
    ]
  },
  {
    id: "medium-108",
    term: "Fraud Proof",
    category: "Layer2",
    definition: "A proof submitted to challenge an incorrect state transition in optimistic rollups.",
    useCase: "Submitting a fraud proof during the dispute window on Optimism.",
    trenchExample: "Fraud proof submitted, let's see if it gets accepted.",
    difficulty: "medium",
    distractors: [
      "A validity proof used in zk-rollups",
      "A transaction signature",
      "A block header"
    ]
  },
  {
    id: "medium-109",
    term: "Sequencer",
    category: "Layer2",
    definition: "The entity responsible for ordering and executing transactions in a rollup.",
    useCase: "Relying on the Arbitrum sequencer to process transactions quickly.",
    trenchExample: "Sequencer went down for 10 minutes, everything froze.",
    difficulty: "medium",
    distractors: [
      "A Layer 1 validator",
      "A block builder",
      "A transaction sender"
    ]
  },
  {
    id: "medium-110",
    term: "Bridge",
    category: "Layer2",
    definition: "A system that allows assets to move between different blockchains.",
    useCase: "Using the official Arbitrum bridge to move ETH from Ethereum to Arbitrum.",
    trenchExample: "Bridged my ETH, fees were surprisingly low today.",
    difficulty: "medium",
    distractors: [
      "A wallet that holds multiple chains",
      "An AMM liquidity pool",
      "A governance voting tool"
    ]
  },
  {
    id: "medium-111",
    term: "Merkle Tree",
    category: "Cryptography",
    definition: "A data structure that allows efficient verification of large datasets using hashes.",
    useCase: "Proving NFT ownership with a Merkle proof in a whitelist mint.",
    trenchExample: "Generated my Merkle proof and minted successfully.",
    difficulty: "medium",
    distractors: [
      "A digital signature algorithm",
      "A consensus mechanism",
      "A token vesting schedule"
    ]
  },
  {
    id: "medium-112",
    term: "Hash Function",
    category: "Cryptography",
    definition: "A function that converts any input into a fixed-length unique string.",
    useCase: "Using keccak256 to create unique identifiers in smart contracts.",
    trenchExample: "Hashed the message with keccak256 for the signature.",
    difficulty: "medium",
    distractors: [
      "An encryption algorithm",
      "A compression tool",
      "A random number generator"
    ]
  },
  {
    id: "medium-113",
    term: "ECDSA",
    category: "Cryptography",
    definition: "The digital signature algorithm used to sign Ethereum transactions.",
    useCase: "Your wallet using ECDSA to prove you own the private key.",
    trenchExample: "ECDSA signature verified, transaction is valid.",
    difficulty: "medium",
    distractors: [
      "A hashing function",
      "A zero-knowledge proof",
      "A consensus rule"
    ]
  },
  {
    id: "medium-114",
    term: "Zero-Knowledge Proof",
    category: "Cryptography",
    definition: "A cryptographic method to prove a statement is true without revealing the underlying information.",
    useCase: "Using ZK proofs on zkSync to keep transaction details private.",
    trenchExample: "ZK proof generation took 8 seconds but it's worth it.",
    difficulty: "medium",
    distractors: [
      "A public transaction method",
      "A simple digital signature",
      "A data compression technique"
    ]
  },
  {
    id: "medium-115",
    term: "Reentrancy",
    category: "Security",
    definition: "An attack where a malicious contract calls back into the original contract before it finishes updating its state.",
    useCase: "A hacker draining a protocol by repeatedly calling a withdraw function.",
    trenchExample: "This contract was vulnerable to reentrancy, lost millions.",
    difficulty: "medium",
    distractors: [
      "A normal double-spend attempt",
      "A gas exhaustion attack",
      "A price oracle manipulation"
    ]
  },
  {
    id: "medium-116",
    term: "Flash Loan Attack",
    category: "Security",
    definition: "Using a flash loan to borrow large amounts of capital for an exploit in a single transaction.",
    useCase: "An attacker using a flash loan to manipulate a price oracle and drain a protocol.",
    trenchExample: "Another flash loan attack just happened on this new protocol.",
    difficulty: "medium",
    distractors: [
      "A normal large borrow with collateral",
      "A regular arbitrage trade",
      "A liquidity provision"
    ]
  },
  {
    id: "medium-117",
    term: "Gnosis Safe",
    category: "Security",
    definition: "A flexible multisignature wallet widely used by DAOs and teams.",
    useCase: "Setting up a 3-of-5 Gnosis Safe for a project treasury.",
    trenchExample: "All funds now in Gnosis Safe, much harder to steal.",
    difficulty: "medium",
    distractors: [
      "A decentralized exchange",
      "A yield optimizer",
      "A cross-chain bridge"
    ]
  },
  {
    id: "medium-118",
    term: "Timelock",
    category: "Governance",
    definition: "A delay enforced before certain sensitive actions can be executed.",
    useCase: "Waiting for the timelock to expire before a DAO proposal takes effect.",
    trenchExample: "Timelock is 48 hours, plenty of time to react.",
    difficulty: "medium",
    distractors: [
      "A token vesting schedule",
      "An instant execution system",
      "A gas optimization tool"
    ]
  },
  {
    id: "medium-119",
    term: "Snapshot",
    category: "Governance",
    definition: "An off-chain voting platform that uses token balances at a specific block height.",
    useCase: "Voting on a proposal using Snapshot without paying gas.",
    trenchExample: "Snapshot vote ending in 2 hours, go vote.",
    difficulty: "medium",
    distractors: [
      "On-chain voting system",
      "A price tracking tool",
      "A liquidity analyzer"
    ]
  },
  {
    id: "medium-120",
    term: "Delegation",
    category: "Governance",
    definition: "Giving your voting power to another address without transferring your tokens.",
    useCase: "Delegating your governance tokens to an active community member.",
    trenchExample: "Delegated my tokens to a based delegate.",
    difficulty: "medium",
    distractors: [
      "Transferring tokens permanently",
      "Locking tokens for staking",
      "Selling governance tokens"
    ]
  },
  {
    id: "medium-121",
    term: "Bonding Curve",
    category: "Tokenomics",
    definition: "A mathematical curve that automatically determines a token's price based on supply.",
    useCase: "Buying early on a bonding curve launch like on Pump.fun.",
    trenchExample: "Bonding curve still climbing, good entry point.",
    difficulty: "medium",
    distractors: [
      "A regular price chart",
      "An impermanent loss calculator",
      "A token burning mechanism"
    ]
  },
  {
    id: "medium-122",
    term: "Emission Schedule",
    category: "Tokenomics",
    definition: "The planned rate at which new tokens are released over time.",
    useCase: "Checking a project's emission schedule before investing.",
    trenchExample: "High emissions coming next year, might create selling pressure.",
    difficulty: "medium",
    distractors: [
      "A one-time token mint",
      "A token burn event",
      "Daily trading volume"
    ]
  },
  {
    id: "medium-123",
    term: "Vesting",
    category: "Tokenomics",
    definition: "A schedule that gradually releases locked tokens to team or investors.",
    useCase: "Waiting for team tokens to finish vesting before expecting sells.",
    trenchExample: "Team vesting cliff ends in 2 months, watch out.",
    difficulty: "medium",
    distractors: [
      "Instant token unlock",
      "Staking rewards",
      "Liquidity pool rewards"
    ]
  },
  {
    id: "medium-124",
    term: "Real Yield",
    category: "Tokenomics",
    definition: "Yield paid from actual protocol revenue rather than new token emissions.",
    useCase: "Earning real yield from trading fees on GMX.",
    trenchExample: "Finally some real yield instead of inflationary APY.",
    difficulty: "medium",
    distractors: [
      "Inflationary staking rewards",
      "Airdrop distributions",
      "Price appreciation only"
    ]
  },
  {
    id: "medium-125",
    term: "Gauge",
    category: "Tokenomics",
    definition: "A voting system where users direct token emissions to specific liquidity pools.",
    useCase: "Voting with veCRV to boost rewards for a particular pool on Curve.",
    trenchExample: "Voted on gauges to maximize my LP returns.",
    difficulty: "medium",
    distractors: [
      "A price chart indicator",
      "A security audit",
      "A wallet feature"
    ]
  },
  {
    id: "medium-126",
    term: "Bribe",
    category: "Tokenomics",
    definition: "Incentives offered to voters to direct gauge votes toward certain pools.",
    useCase: "Offering bribes on Votium to attract votes for your pool.",
    trenchExample: "Took a nice bribe to vote for this farm.",
    difficulty: "medium",
    distractors: [
      "A community giveaway",
      "Referral program rewards",
      "Staking bonuses"
    ]
  },
  {
    id: "medium-127",
    term: "veToken",
    category: "Tokenomics",
    definition: "Vote-escrowed tokens that give boosted voting power and rewards when locked.",
    useCase: "Locking tokens to get veCRV or veBAL for maximum benefits.",
    trenchExample: "Locked for 4 years to max out my veToken power.",
    difficulty: "medium",
    distractors: [
      "Liquid tradable tokens",
      "Stablecoins",
      "Governance tokens without lock"
    ]
  },
  {
    id: "medium-128",
    term: "Proxy Contract",
    category: "Development",
    definition: "A contract that forwards calls to another contract, allowing logic upgrades.",
    useCase: "Deploying upgradeable contracts using UUPS or Transparent proxies.",
    trenchExample: "They upgraded through the proxy, hope the new logic is safe.",
    difficulty: "medium",
    distractors: [
      "A simple token contract",
      "A multisig wallet",
      "A liquidity pool contract"
    ]
  },
  {
    id: "medium-129",
    term: "CREATE2",
    category: "Development",
    definition: "An opcode that allows deterministic deployment of smart contracts to known addresses.",
    useCase: "Using CREATE2 for predictable addresses across multiple chains.",
    trenchExample: "Deployed with CREATE2 so the address is the same everywhere.",
    difficulty: "medium",
    distractors: [
      "A standard token deployment method",
      "A gas saving technique",
      "A signature method"
    ]
  },
  {
    id: "medium-130",
    term: "ABI",
    category: "Development",
    definition: "The interface definition that tells applications how to interact with a smart contract.",
    useCase: "Loading a contract ABI in your frontend to call its functions.",
    trenchExample: "Wrong ABI loaded, all function calls are failing.",
    difficulty: "medium",
    distractors: [
      "A token standard",
      "A gas limit setting",
      "A security report"
    ]
  },
  {
    id: "medium-131",
    term: "Order Book",
    category: "Exchange",
    definition: "A real-time list of buy and sell orders at various price levels.",
    useCase: "Analyzing order book depth before placing a large limit order.",
    trenchExample: "Order book looking thin, big move coming soon.",
    difficulty: "medium",
    distractors: [
      "An AMM liquidity pool",
      "A wallet balance",
      "A price chart"
    ]
  },
  {
    id: "medium-132",
    term: "Market Maker",
    category: "Exchange",
    definition: "A professional entity that provides liquidity by continuously quoting buy and sell prices.",
    useCase: "Market makers keeping tight spreads on major trading pairs.",
    trenchExample: "Market makers pulled liquidity, spread widened a lot.",
    difficulty: "medium",
    distractors: [
      "A retail trader",
      "An AMM liquidity provider",
      "A long-term holder"
    ]
  },
  {
    id: "medium-133",
    term: "Custody",
    category: "Exchange",
    definition: "Secure storage of crypto assets by a third party on behalf of users.",
    useCase: "Using Fireblocks or Coinbase Custody for institutional funds.",
    trenchExample: "Moved everything to custody, no more self-custody stress.",
    difficulty: "medium",
    distractors: [
      "Self-custody in a wallet",
      "A yield farming strategy",
      "A trading bot"
    ]
  },
  {
    id: "medium-134",
    term: "Perpetual Futures",
    category: "Market",
    definition: "Futures contracts without expiration dates that use funding rates to stay close to spot price.",
    useCase: "Trading BTC perpetuals with leverage on Binance or Bybit.",
    trenchExample: "My perp position is up big, funding is positive.",
    difficulty: "medium",
    distractors: [
      "Spot trading",
      "Options contracts",
      "NFT trading"
    ]
  },
  {
    id: "medium-135",
    term: "Funding Rate",
    category: "Market",
    definition: "Payments exchanged between long and short positions in perpetual futures.",
    useCase: "Receiving funding payments while holding a long position.",
    trenchExample: "Funding rate is paying me every 8 hours, nice.",
    difficulty: "medium",
    distractors: [
      "Daily spot margin interest",
      "Gas fees",
      "Staking rewards"
    ]
  },
  {
    id: "medium-136",
    term: "Cross-Chain Bridge",
    category: "Protocol",
    definition: "A protocol that enables transferring assets and data between different blockchains.",
    useCase: "Using Wormhole or LayerZero to move assets across chains.",
    trenchExample: "Bridged via cross-chain, arrived safely.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 rollup",
      "An AMM",
      "A governance tool"
    ]
  },
  {
    id: "medium-137",
    term: "Oracle",
    category: "Infrastructure",
    definition: "A decentralized service that supplies external data to smart contracts.",
    useCase: "Using Chainlink price feeds in a lending protocol.",
    trenchExample: "Oracle price lagged, caused some liquidations.",
    difficulty: "medium",
    distractors: [
      "A trading bot",
      "A validator node",
      "A sequencer"
    ]
  },
  {
    id: "medium-138",
    term: "Mempool",
    category: "Blockchain",
    definition: "The pool of unconfirmed transactions waiting to be included in a block.",
    useCase: "Monitoring the mempool for large transactions or MEV opportunities.",
    trenchExample: "Mempool is packed, high gas incoming.",
    difficulty: "medium",
    distractors: [
      "List of confirmed blocks",
      "Wallet address database",
      "Validator list"
    ]
  },
  {
    id: "medium-139",
    term: "Reorg",
    category: "Blockchain",
    definition: "A temporary change in the blockchain's recent history when a different chain becomes longer.",
    useCase: "A transaction being dropped due to a chain reorganization.",
    trenchExample: "Got reorged again, my tx was removed.",
    difficulty: "medium",
    distractors: [
      "A permanent hard fork",
      "Network upgrade",
      "Validator downtime"
    ]
  },
  {
    id: "medium-140",
    term: "Genesis Block",
    category: "Blockchain",
    definition: "The first block in a blockchain that starts the entire chain.",
    useCase: "Examining Bitcoin's genesis block with its famous embedded message.",
    trenchExample: "Genesis block still the most iconic in crypto.",
    difficulty: "medium",
    distractors: [
      "The latest block",
      "A test block",
      "A validator block"
    ]
  },
  {
    id: "medium-141",
    term: "Uncle Block",
    category: "Blockchain",
    definition: "A valid block that was not selected for the main chain but still receives a partial reward.",
    useCase: "Miners earning rewards from uncle blocks in Ethereum's old Proof of Work.",
    trenchExample: "Mined an uncle block, small reward but better than nothing.",
    difficulty: "medium",
    distractors: [
      "An invalid rejected block",
      "A pending transaction",
      "A testnet block"
    ]
  },
  {
    id: "medium-142",
    term: "Nonce",
    category: "Blockchain",
    definition: "A unique number used in each transaction to prevent replay attacks.",
    useCase: "Fixing a nonce error when resending a stuck transaction.",
    trenchExample: "Nonce too low, had to cancel and increase nonce.",
    difficulty: "medium",
    distractors: [
      "A type of token",
      "Wallet password",
      "Seed phrase word"
    ]
  },
  {
    id: "medium-143",
    term: "Calldata",
    category: "Layer2",
    definition: "The data attached to a transaction, especially used by optimistic rollups to post compressed L2 data to Ethereum.",
    useCase: "Optimism posting batch data as calldata to L1.",
    trenchExample: "Calldata costs are high again, L2 fees rising.",
    difficulty: "medium",
    distractors: [
      "Token metadata",
      "User address data",
      "Gas price info"
    ]
  },
  {
    id: "medium-144",
    term: "Output Root",
    category: "Layer2",
    definition: "A cryptographic commitment of the entire Layer 2 state posted periodically to Layer 1.",
    useCase: "Using the output root to prove withdrawal eligibility.",
    trenchExample: "Output root posted, starting withdrawal process.",
    difficulty: "medium",
    distractors: [
      "Transaction Merkle root",
      "Validator signature",
      "Gas oracle value"
    ]
  },
  {
    id: "medium-145",
    term: "Based Rollup",
    category: "Layer2",
    definition: "A Layer 2 rollup that uses Layer 1 validators for sequencing instead of its own sequencer.",
    useCase: "Using a based rollup to inherit Ethereum's decentralization.",
    trenchExample: "Based rollups might be the future, no sequencer risk.",
    difficulty: "medium",
    distractors: [
      "A centralized sequencer rollup",
      "A zero-knowledge rollup",
      "A sidechain"
    ]
  },
  {
    id: "medium-146",
    term: "Superchain",
    category: "Layer2",
    definition: "A network of interoperable OP Stack chains sharing security and standards.",
    useCase: "Moving assets seamlessly between Base and other Superchain projects.",
    trenchExample: "Superchain bridging is actually smooth now.",
    difficulty: "medium",
    distractors: [
      "A single Layer 1 blockchain",
      "A privacy chain",
      "A new token standard"
    ]
  },
  {
    id: "medium-147",
    term: "veTokenomics",
    category: "Tokenomics",
    definition: "A model where users lock tokens to receive vote-escrowed versions with boosted benefits.",
    useCase: "Locking tokens to get maximum voting power and rewards.",
    trenchExample: "Locked for max veToken, now voting with serious power.",
    difficulty: "medium",
    distractors: [
      "Liquid token trading",
      "Simple staking",
      "One-time mint"
    ]
  },
  {
    id: "medium-148",
    term: "Real Yield",
    category: "Tokenomics",
    definition: "Sustainable yield backed by actual protocol revenue rather than new token inflation.",
    useCase: "Earning real yield from protocol fees instead of emissions.",
    trenchExample: "This project finally delivering real yield, not fake APY.",
    difficulty: "medium",
    distractors: [
      "Inflationary rewards",
      "Airdrops",
      "Price speculation"
    ]
  },
  {
    id: "medium-149",
    term: "Gauge Voting",
    category: "Tokenomics",
    definition: "A system where users vote to direct token emissions to chosen liquidity pools.",
    useCase: "Using veCRV to vote on Curve gauges.",
    trenchExample: "Participating in gauge voting to boost my pool.",
    difficulty: "medium",
    distractors: [
      "Price chart voting",
      "Security audit voting",
      "Wallet setting"
    ]
  },
  {
    id: "medium-150",
    term: "Bribe",
    category: "Tokenomics",
    definition: "Incentives paid to voters to influence gauge voting results.",
    useCase: "Offering bribes to attract votes for a specific liquidity pool.",
    trenchExample: "Accepted a good bribe for this week's gauge vote.",
    difficulty: "medium",
    distractors: [
      "Community giveaway",
      "Referral bonus",
      "Staking reward"
    ]
  },
    {
    id: "medium-151",
    term: "Health Factor",
    category: "DeFi",
    definition: "A number that represents how safe your borrowed position is. When it drops below 1, your collateral can be liquidated.",
    useCase: "Monitoring health factor on Aave while using ETH as collateral for a USDC loan.",
    trenchExample: "Health factor sitting at 1.08, one more dip and I'm getting liquidated.",
    difficulty: "medium",
    distractors: [
      "The percentage of yield earned on supplied assets",
      "The ratio of your collateral to total protocol TVL",
      "The gas multiplier applied to your transaction"
    ]
  },
  {
    id: "medium-152",
    term: "Utilization Rate",
    category: "DeFi",
    definition: "The percentage of available assets in a lending pool that are currently borrowed.",
    useCase: "Checking high utilization on a USDC pool before supplying more capital.",
    trenchExample: "Utilization at 95%, borrow APY is looking very attractive right now.",
    difficulty: "medium",
    distractors: [
      "The percentage of tokens you own in a liquidity pool",
      "The reward rate for liquidity providers",
      "The current gas price level"
    ]
  },
  {
    id: "medium-153",
    term: "Overcollateralized",
    category: "DeFi",
    definition: "When the value of collateral locked is higher than the amount borrowed to provide a safety buffer.",
    useCase: "Borrowing USDC against 150% worth of ETH on MakerDAO.",
    trenchExample: "Position is overcollateralized at 180%, feeling pretty safe for now.",
    difficulty: "medium",
    distractors: [
      "Borrowing more than the collateral value",
      "A loan with no collateral required",
      "A trade with equal value on both sides"
    ]
  },
  {
    id: "medium-154",
    term: "Account Abstraction",
    category: "Development",
    definition: "A system that allows smart contracts to act as user accounts with custom logic for transactions.",
    useCase: "Using ERC-4337 to create gasless and more user-friendly wallets.",
    trenchExample: "Finally using account abstraction, no more worrying about gas or seed phrases.",
    difficulty: "medium",
    distractors: [
      "A new token standard for NFTs",
      "A Layer 2 scaling solution",
      "A cross-chain messaging protocol"
    ]
  },
  {
    id: "medium-155",
    term: "ERC-4337",
    category: "Protocol",
    definition: "A standard for account abstraction that enables smart contract wallets without changing Ethereum's core rules.",
    useCase: "Creating a smart wallet that can pay gas in stablecoins using ERC-4337.",
    trenchExample: "ERC-4337 wallets are actually usable now, this changes everything.",
    difficulty: "medium",
    distractors: [
      "A new NFT token standard",
      "A Layer 2 consensus mechanism",
      "A token vesting contract"
    ]
  },
  {
    id: "medium-156",
    term: "Paymaster",
    category: "Development",
    definition: "A smart contract that can sponsor gas fees for other users in account abstraction.",
    useCase: "A dApp using a paymaster so users can transact without holding ETH.",
    trenchExample: "This dApp has a paymaster, I didn't even need ETH for gas.",
    difficulty: "medium",
    distractors: [
      "A liquidity provider in an AMM",
      "A block builder in MEV",
      "A validator in Proof of Stake"
    ]
  },
  {
    id: "medium-157",
    term: "Bundler",
    category: "Infrastructure",
    definition: "A service that groups multiple user operations together before sending them to the blockchain.",
    useCase: "Using a bundler to execute several actions in one transaction with account abstraction.",
    trenchExample: "Bundler just included my userops, smooth execution.",
    difficulty: "medium",
    distractors: [
      "A transaction sequencer",
      "A liquidity aggregator",
      "A price oracle"
    ]
  },
  {
    id: "medium-158",
    term: "Restaking",
    category: "Protocol",
    definition: "Reusing already staked ETH on Ethereum to secure other networks and earn extra rewards.",
    useCase: "Restaking ETH through EigenLayer to earn additional yield.",
    trenchExample: "Restaked my ETH on EigenLayer, now earning on multiple networks.",
    difficulty: "medium",
    distractors: [
      "Staking on a Layer 2 chain",
      "Providing liquidity to an AMM",
      "Locking tokens for governance"
    ]
  },
  {
    id: "medium-159",
    term: "EigenLayer",
    category: "Protocol",
    definition: "A restaking protocol that allows ETH stakers to secure additional networks.",
    useCase: "Using EigenLayer to restake stETH and earn extra points and rewards.",
    trenchExample: "Just restaked on EigenLayer, AVS yields looking good.",
    difficulty: "medium",
    distractors: [
      "A new Layer 2 rollup",
      "A DEX aggregator",
      "A governance platform"
    ]
  },
  {
    id: "medium-160",
    term: "Blob",
    category: "Scaling",
    definition: "Temporary data storage introduced in Dencun upgrade for cheap data availability on Ethereum.",
    useCase: "Rollups using blobs instead of calldata to reduce posting costs.",
    trenchExample: "Blobs made L2 fees drop hard after Dencun.",
    difficulty: "medium",
    distractors: [
      "A new token standard",
      "A governance voting tool",
      "A cross-chain message"
    ]
  },
  {
    id: "medium-161",
    term: "Dencun Upgrade",
    category: "Blockchain",
    definition: "The Ethereum upgrade that introduced blobs for cheaper Layer 2 data posting.",
    useCase: "Experiencing much lower fees on rollups after the Dencun upgrade.",
    trenchExample: "Dencun finally shipped, L2 fees are actually cheap now.",
    difficulty: "medium",
    distractors: [
      "A new Layer 2 blockchain launch",
      "A token burning event",
      "A consensus mechanism change"
    ]
  },
  {
    id: "medium-162",
    term: "Proto-Danksharding",
    category: "Scaling",
    definition: "The first step toward full danksharding that introduced blobs for data availability.",
    useCase: "Rollups benefiting from proto-danksharding after Dencun.",
    trenchExample: "Proto-danksharding delivered, data costs dropped significantly.",
    difficulty: "medium",
    distractors: [
      "A full danksharding implementation",
      "A new consensus algorithm",
      "A tokenomics overhaul"
    ]
  },
  {
    id: "medium-163",
    term: "Lido",
    category: "Protocol",
    definition: "The largest liquid staking protocol on Ethereum that issues stETH.",
    useCase: "Staking ETH through Lido to receive liquid stETH while keeping it usable.",
    trenchExample: "Staked more ETH on Lido, accumulating stETH.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 scaling solution",
      "A DEX aggregator",
      "A governance voting platform"
    ]
  },
  {
    id: "medium-164",
    term: "Rocket Pool",
    category: "Protocol",
    definition: "A decentralized liquid staking protocol where anyone can run a node with less ETH.",
    useCase: "Staking with Rocket Pool to support smaller node operators.",
    trenchExample: "Moved some ETH to Rocket Pool for better decentralization.",
    difficulty: "medium",
    distractors: [
      "A centralized staking service",
      "A yield farming platform",
      "A cross-chain bridge"
    ]
  },
  {
    id: "medium-165",
    term: "stETH",
    category: "Tokenomics",
    definition: "Liquid staked ETH from Lido that represents staked ETH plus rewards.",
    useCase: "Using stETH in DeFi while still earning staking rewards.",
    trenchExample: "Holding stETH so I can keep using it in DeFi.",
    difficulty: "medium",
    distractors: [
      "A wrapped version of ETH",
      "A stablecoin pegged to ETH",
      "A governance token"
    ]
  },
  {
    id: "medium-166",
    term: "Liquid Staking",
    category: "DeFi",
    definition: "Staking tokens while receiving a liquid token that represents your staked position.",
    useCase: "Staking ETH through Lido to get stETH that can still be used in DeFi.",
    trenchExample: "Liquid staking is so much better than locked staking.",
    difficulty: "medium",
    distractors: [
      "Staking with no rewards",
      "Providing liquidity to an AMM",
      "Locking tokens for governance"
    ]
  },
  {
    id: "medium-167",
    term: "EigenLayer",
    category: "Protocol",
    definition: "The leading restaking protocol on Ethereum.",
    useCase: "Restaking stETH through EigenLayer to secure other networks.",
    trenchExample: "Restaked on EigenLayer, now earning on multiple AVSs.",
    difficulty: "medium",
    distractors: [
      "A new Layer 2 rollup",
      "A DEX aggregator",
      "A stablecoin issuer"
    ]
  },
  {
    id: "medium-168",
    term: "AVS",
    category: "Protocol",
    definition: "Actively Validated Service — networks or applications secured by EigenLayer restakers.",
    useCase: "Providing security to a new AVS by restaking ETH.",
    trenchExample: "This new AVS is offering good rewards for restakers.",
    difficulty: "medium",
    distractors: [
      "A type of token",
      "A governance proposal",
      "A liquidity pool"
    ]
  },
  {
    id: "medium-169",
    term: "Delta Neutral",
    category: "Market",
    definition: "A trading strategy that aims to profit without being exposed to price direction.",
    useCase: "Running a delta neutral strategy by hedging perpetuals with spot positions.",
    trenchExample: "My delta neutral position is printing steady yield.",
    difficulty: "medium",
    distractors: [
      "A directional long or short bet",
      "Simple spot holding",
      "Providing liquidity without hedging"
    ]
  },
  {
    id: "medium-170",
    term: "Basis Trade",
    category: "Market",
    definition: "A trading strategy that profits from the difference between spot and futures prices.",
    useCase: "Executing a cash and carry basis trade with perpetuals.",
    trenchExample: "Basis trade still paying well on this pair.",
    difficulty: "medium",
    distractors: [
      "A directional price bet",
      "A liquidity provision strategy",
      "An options trading strategy"
    ]
  },
  {
    id: "medium-171",
    term: "Carry Trade",
    category: "Market",
    definition: "Borrowing in a low interest asset to invest in a higher yielding one.",
    useCase: "Borrowing stablecoins at low rates to lend in high yield DeFi pools.",
    trenchExample: "Running a carry trade, borrowing cheap and lending expensive.",
    difficulty: "medium",
    distractors: [
      "A directional price speculation",
      "Simple spot holding",
      "Liquidity providing"
    ]
  },
  {
    id: "medium-172",
    term: "Stablecoin Peg",
    category: "Market",
    definition: "The mechanism that keeps a stablecoin's value close to its target (usually $1).",
    useCase: "Monitoring USDC's peg during market volatility.",
    trenchExample: "USDT peg looking a bit shaky today.",
    difficulty: "medium",
    distractors: [
      "The price of the stablecoin going up",
      "The total supply of the stablecoin",
      "The trading volume of the stablecoin"
    ]
  },
  {
    id: "medium-173",
    term: "Depeg",
    category: "Market",
    definition: "When a stablecoin loses its intended $1 value.",
    useCase: "Watching UST completely depeg during the Terra collapse.",
    trenchExample: "Stablecoin just depegged hard, total panic selling.",
    difficulty: "medium",
    distractors: [
      "A price increase of a stablecoin",
      "A successful stablecoin launch",
      "A new stablecoin partnership"
    ]
  },
  {
    id: "medium-174",
    term: "Arbitrage",
    category: "Market",
    definition: "Buying an asset on one platform and instantly selling it on another to profit from price differences.",
    useCase: "Using a flash loan to arbitrage a price difference between two DEXes.",
    trenchExample: "Just arb'd 0.4 ETH between Uniswap and another DEX.",
    difficulty: "medium",
    distractors: [
      "A directional price bet",
      "Liquidity providing",
      "Long-term holding"
    ]
  },
  {
    id: "medium-175",
    term: "Sandwich Attack",
    category: "Security",
    definition: "An MEV attack where a bot places trades before and after your transaction to profit from the price movement.",
    useCase: "Getting sandwiched on a large swap and paying extra slippage.",
    trenchExample: "Got sandwiched hard on that swap, lost 1.2%.",
    difficulty: "medium",
    distractors: [
      "A normal front-running attack",
      "A back-running attack",
      "A simple slippage issue"
    ]
  },
  {
    id: "medium-176",
    term: "Front-Running",
    category: "Security",
    definition: "Seeing a pending transaction and placing your own transaction before it to profit.",
    useCase: "A bot front-running a large buy order to push the price up.",
    trenchExample: "Clearly got front-run on that big buy.",
    difficulty: "medium",
    distractors: [
      "A normal MEV arbitrage",
      "A sandwich attack",
      "A back-running attack"
    ]
  },
  {
    id: "medium-177",
    term: "Back-Running",
    category: "Security",
    definition: "Placing a transaction immediately after another known transaction to capture value.",
    useCase: "A bot back-running a large trade to capture the resulting price movement.",
    trenchExample: "Someone back-ran my large swap and took the profit.",
    difficulty: "medium",
    distractors: [
      "Front-running",
      "Sandwich attack",
      "Normal arbitrage"
    ]
  },
  {
    id: "medium-178",
    term: "MEV-Boost",
    category: "Infrastructure",
    definition: "An optional software that allows Ethereum validators to receive better block rewards through professional builders.",
    useCase: "Validators using MEV-Boost to maximize their earnings.",
    trenchExample: "Running MEV-Boost, rewards are much better now.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 scaling solution",
      "A new consensus mechanism",
      "A token standard"
    ]
  },
  {
    id: "medium-179",
    term: "Danksharding",
    category: "Scaling",
    definition: "The future Ethereum scaling plan that introduces massive data availability through blobs.",
    useCase: "Looking forward to full danksharding for even cheaper rollups.",
    trenchExample: "Danksharding will make L2 fees basically free.",
    difficulty: "medium",
    distractors: [
      "A current Layer 2 solution",
      "A new consensus algorithm",
      "A tokenomics model"
    ]
  },
  {
    id: "medium-180",
    term: "EIP-4844",
    category: "Scaling",
    definition: "The upgrade (part of Dencun) that introduced blob transactions for cheaper data.",
    useCase: "Rollups using EIP-4844 blobs to reduce data posting costs.",
    trenchExample: "EIP-4844 finally live, L2 fees dropped dramatically.",
    difficulty: "medium",
    distractors: [
      "A new token standard",
      "A governance proposal",
      "A security improvement"
    ]
  },
  {
    id: "medium-181",
    term: "Blob Transaction",
    category: "Scaling",
    definition: "A special type of transaction designed for cheap temporary data storage.",
    useCase: "Rollups posting data using blob transactions after Dencun.",
    trenchExample: "Switched to blob txs, data costs are way lower now.",
    difficulty: "medium",
    distractors: [
      "A normal Ethereum transaction",
      "A cross-chain message",
      "A governance vote"
    ]
  },
  {
    id: "medium-182",
    term: "L2Beat",
    category: "Infrastructure",
    definition: "A website that provides transparent risk analysis and data on Layer 2 solutions.",
    useCase: "Checking L2Beat before using a new rollup.",
    trenchExample: "Always check L2Beat before bridging big money.",
    difficulty: "medium",
    distractors: [
      "A price tracking site",
      "A DEX aggregator",
      "A wallet security tool"
    ]
  },
  {
    id: "medium-183",
    term: "DefiLlama",
    category: "Infrastructure",
    definition: "The leading dashboard for tracking DeFi TVL and protocol metrics.",
    useCase: "Using DefiLlama to compare TVL across different protocols.",
    trenchExample: "DefiLlama shows this protocol TVL dropping fast.",
    difficulty: "medium",
    distractors: [
      "A price chart website",
      "A news aggregator",
      "A wallet tracker"
    ]
  },
  {
    id: "medium-184",
    term: "Dune Analytics",
    category: "Infrastructure",
    definition: "A platform for creating and sharing on-chain data dashboards and queries.",
    useCase: "Analyzing protocol metrics using Dune dashboards.",
    trenchExample: "Made a new Dune dashboard for this protocol's activity.",
    difficulty: "medium",
    distractors: [
      "A trading terminal",
      "A wallet app",
      "A news site"
    ]
  },
  {
    id: "medium-185",
    term: "Nansen",
    category: "Infrastructure",
    definition: "A blockchain analytics platform that tracks smart money and wallet behavior.",
    useCase: "Using Nansen to follow smart money wallets.",
    trenchExample: "Nansen just showed a big whale accumulating.",
    difficulty: "medium",
    distractors: [
      "A price tracking tool",
      "A DEX aggregator",
      "A governance platform"
    ]
  },
  {
    id: "medium-186",
    term: "Arkham Intelligence",
    category: "Infrastructure",
    definition: "A platform that deanonymizes blockchain addresses and labels entities.",
    useCase: "Using Arkham to identify whale wallets and exchanges.",
    trenchExample: "Arkham just labeled that wallet as a big exchange.",
    difficulty: "medium",
    distractors: [
      "A trading terminal",
      "A news aggregator",
      "A wallet security tool"
    ]
  },
  {
    id: "medium-187",
    term: "Chainlink",
    category: "Infrastructure",
    definition: "The leading decentralized oracle network that provides real-world data to smart contracts.",
    useCase: "Using Chainlink price feeds in a DeFi lending protocol.",
    trenchExample: "Chainlink oracle just updated, prices looking accurate.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 scaling solution",
      "A DEX aggregator",
      "A governance platform"
    ]
  },
  {
    id: "medium-188",
    term: "Pyth Network",
    category: "Infrastructure",
    definition: "A fast oracle network focused on delivering high-frequency market data.",
    useCase: "Using Pyth for real-time price feeds in perpetuals trading.",
    trenchExample: "Pyth prices are faster than Chainlink for perps.",
    difficulty: "medium",
    distractors: [
      "A new Layer 2 chain",
      "A token standard",
      "A yield optimizer"
    ]
  },
  {
    id: "medium-189",
    term: "Redstone",
    category: "Infrastructure",
    definition: "A modular oracle solution that offers flexible data feeds for DeFi.",
    useCase: "Integrating Redstone oracles for custom asset prices.",
    trenchExample: "Switched to Redstone for better price coverage.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 rollup",
      "A governance tool",
      "A wallet app"
    ]
  },
  {
    id: "medium-190",
    term: "API3",
    category: "Infrastructure",
    definition: "A decentralized oracle platform where data providers run their own nodes.",
    useCase: "Using API3 for direct first-party data feeds.",
    trenchExample: "API3 first-party oracles are more trustworthy.",
    difficulty: "medium",
    distractors: [
      "A cross-chain bridge",
      "A DEX aggregator",
      "A security audit tool"
    ]
  },
  {
    id: "medium-191",
    term: "Band Protocol",
    category: "Infrastructure",
    definition: "A cross-chain oracle platform focused on providing data to multiple blockchains.",
    useCase: "Using Band Protocol oracles on Cosmos-based chains.",
    trenchExample: "Band Protocol just delivered fresh data.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 solution",
      "A token standard",
      "A governance platform"
    ]
  },
  {
    id: "medium-192",
    term: "The Graph",
    category: "Infrastructure",
    definition: "A decentralized protocol for indexing and querying blockchain data.",
    useCase: "Building subgraphs to query protocol data efficiently.",
    trenchExample: "My subgraph on The Graph is finally indexing properly.",
    difficulty: "medium",
    distractors: [
      "A price tracking site",
      "A DEX aggregator",
      "A wallet security tool"
    ]
  },
  {
    id: "medium-193",
    term: "Subgraph",
    category: "Development",
    definition: "A custom index of blockchain data created using The Graph protocol.",
    useCase: "Querying NFT ownership data through a custom subgraph.",
    trenchExample: "Deployed a new subgraph for this protocol.",
    difficulty: "medium",
    distractors: [
      "A smart contract",
      "A token standard",
      "A governance proposal"
    ]
  },
  {
    id: "medium-194",
    term: "Covalent",
    category: "Infrastructure",
    definition: "A unified API for accessing historical and real-time blockchain data across chains.",
    useCase: "Using Covalent API to fetch wallet transaction history.",
    trenchExample: "Covalent API makes multi-chain data easy.",
    difficulty: "medium",
    distractors: [
      "A trading terminal",
      "A news aggregator",
      "A wallet app"
    ]
  },
  {
    id: "medium-195",
    term: "Moralis",
    category: "Infrastructure",
    definition: "A Web3 development platform that provides APIs and tools for building dApps.",
    useCase: "Using Moralis to speed up backend development for a dApp.",
    trenchExample: "Moralis saved me weeks of work on this project.",
    difficulty: "medium",
    distractors: [
      "A DeFi protocol",
      "A Layer 2 chain",
      "A security tool"
    ]
  },
  {
    id: "medium-196",
    term: "Alchemy",
    category: "Infrastructure",
    definition: "A popular blockchain development platform that provides powerful APIs and node infrastructure.",
    useCase: "Using Alchemy as the RPC provider for a dApp.",
    trenchExample: "Switched to Alchemy RPC, much more reliable now.",
    difficulty: "medium",
    distractors: [
      "A DEX aggregator",
      "A yield farming platform",
      "A governance tool"
    ]
  },
  {
    id: "medium-197",
    term: "Infura",
    category: "Infrastructure",
    definition: "A widely used Ethereum and IPFS infrastructure provider.",
    useCase: "Connecting your dApp to Ethereum through Infura nodes.",
    trenchExample: "Infura went down again, had to switch providers.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 solution",
      "A token standard",
      "A security audit service"
    ]
  },
  {
    id: "medium-198",
    term: "QuickNode",
    category: "Infrastructure",
    definition: "A blockchain node service that offers fast and reliable RPC endpoints.",
    useCase: "Using QuickNode for low-latency RPC access across multiple chains.",
    trenchExample: "QuickNode RPC is blazing fast compared to others.",
    difficulty: "medium",
    distractors: [
      "A DeFi lending protocol",
      "A cross-chain bridge",
      "A governance platform"
    ]
  },
  {
    id: "medium-199",
    term: "Tenderly",
    category: "Development",
    definition: "A development platform for simulating, debugging, and monitoring smart contracts.",
    useCase: "Using Tenderly to simulate transactions before executing them.",
    trenchExample: "Simulated on Tenderly first, saved me from a bad tx.",
    difficulty: "medium",
    distractors: [
      "A trading terminal",
      "A price oracle",
      "A wallet security tool"
    ]
  },
  {
    id: "medium-200",
    term: "Hardhat",
    category: "Development",
    definition: "A popular Ethereum development environment for compiling, testing, and deploying smart contracts.",
    useCase: "Using Hardhat to test and deploy smart contracts locally.",
    trenchExample: "Hardhat is still the best for local development and testing.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 blockchain",
      "A DeFi protocol",
      "A security audit tool"
    ]
  },
    {
    id: "medium-201",
    term: "Foundry",
    category: "Development",
    definition: "A fast and flexible smart contract development toolkit written in Rust, popular for testing and deploying contracts.",
    useCase: "Using Foundry to write tests and deploy contracts much faster than Hardhat.",
    trenchExample: "Switched to Foundry, tests run so much faster now.",
    difficulty: "medium",
    distractors: [
      "A new Layer 2 blockchain",
      "A DeFi lending protocol",
      "A cross-chain bridge"
    ]
  },
  {
    id: "medium-202",
    term: "OpenZeppelin",
    category: "Development",
    definition: "A library of secure, audited smart contract templates and utilities.",
    useCase: "Using OpenZeppelin Contracts for ERC-20, Ownable, and ReentrancyGuard.",
    trenchExample: "Always use OpenZeppelin libraries, saves so many bugs.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 scaling solution",
      "A price oracle network",
      "A governance voting platform"
    ]
  },
  {
    id: "medium-203",
    term: "Slither",
    category: "Security",
    definition: "A static analyzer tool that detects vulnerabilities in Solidity smart contracts.",
    useCase: "Running Slither on your contract before deployment to catch common bugs.",
    trenchExample: "Slither found a reentrancy issue, good I checked.",
    difficulty: "medium",
    distractors: [
      "A gas optimization tool",
      "A frontend framework",
      "A testing library"
    ]
  },
  {
    id: "medium-204",
    term: "Mythril",
    category: "Security",
    definition: "A security analysis tool for EVM bytecode that finds vulnerabilities using symbolic execution.",
    useCase: "Running Mythril to detect complex attack vectors in a contract.",
    trenchExample: "Mythril caught a hidden integer overflow, saved us.",
    difficulty: "medium",
    distractors: [
      "A deployment tool",
      "A frontend library",
      "A price feed oracle"
    ]
  },
  {
    id: "medium-205",
    term: "Etherscan",
    category: "Infrastructure",
    definition: "The most popular blockchain explorer for viewing Ethereum transactions, contracts, and tokens.",
    useCase: "Verifying a smart contract on Etherscan and reading its source code.",
    trenchExample: "Checked the contract on Etherscan, looks legit.",
    difficulty: "medium",
    distractors: [
      "A trading terminal",
      "A wallet app",
      "A DeFi dashboard"
    ]
  },
  {
    id: "medium-206",
    term: "Solidity",
    category: "Development",
    definition: "The main programming language used to write smart contracts on Ethereum and EVM-compatible chains.",
    useCase: "Writing a new DeFi protocol using Solidity.",
    trenchExample: "Still coding in Solidity, version 0.8.20 now.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 scaling solution",
      "A token standard",
      "A consensus mechanism"
    ]
  },
  {
    id: "medium-207",
    term: "Vyper",
    category: "Development",
    definition: "A Python-like programming language for Ethereum smart contracts focused on security and simplicity.",
    useCase: "Writing a secure vault contract in Vyper instead of Solidity.",
    trenchExample: "Some projects are switching to Vyper for better security.",
    difficulty: "medium",
    distractors: [
      "A testing framework",
      "A deployment tool",
      "A frontend library"
    ]
  },
  {
    id: "medium-208",
    term: "Yul",
    category: "Development",
    definition: "An intermediate low-level language for the Ethereum Virtual Machine.",
    useCase: "Writing optimized code in Yul for gas efficiency in complex contracts.",
    trenchExample: "Had to drop down to Yul for this gas optimization.",
    difficulty: "medium",
    distractors: [
      "A high-level contract language",
      "A frontend framework",
      "A security scanner"
    ]
  },
  {
    id: "medium-209",
    term: "NFT Metadata",
    category: "NFT",
    definition: "The data (usually JSON) that describes an NFT's properties, image, and attributes.",
    useCase: "Hosting NFT metadata on IPFS for decentralized storage.",
    trenchExample: "Metadata reveal just dropped, traits looking good.",
    difficulty: "medium",
    distractors: [
      "The smart contract code",
      "The transaction hash",
      "The wallet address"
    ]
  },
  {
    id: "medium-210",
    term: "ERC-1155",
    category: "Protocol",
    definition: "A token standard that supports both fungible and non-fungible tokens in one contract.",
    useCase: "Using ERC-1155 for a game that has multiple item types and currencies.",
    trenchExample: "This collection uses ERC-1155, can batch transfer items.",
    difficulty: "medium",
    distractors: [
      "A standard only for fungible tokens",
      "A standard only for NFTs",
      "A cross-chain messaging standard"
    ]
  },
  {
    id: "medium-211",
    term: "Floor Sweep",
    category: "NFT",
    definition: "Buying many NFTs at the collection's lowest listed price (the floor).",
    useCase: "Sweeping 20 NFTs from the floor during a dip.",
    trenchExample: "Just swept 15 from the floor, this collection is heating up.",
    difficulty: "medium",
    distractors: [
      "Selling NFTs at the highest price",
      "Minting new NFTs",
      "Burning NFTs"
    ]
  },
  {
    id: "medium-212",
    term: "Rarity Tools",
    category: "NFT",
    definition: "Websites that calculate how rare specific traits are within an NFT collection.",
    useCase: "Using Rarity Tools to find the rarest NFTs before buying.",
    trenchExample: "Checked Rarity Tools, this one is top 0.8%, worth it.",
    difficulty: "medium",
    distractors: [
      "A price tracking site",
      "A wallet tracker",
      "A trading volume dashboard"
    ]
  },
  {
    id: "medium-213",
    term: "On-Chain NFT",
    category: "NFT",
    definition: "An NFT where the image and metadata are stored directly on the blockchain.",
    useCase: "Collecting fully on-chain NFTs like CryptoPunks or Art Blocks.",
    trenchExample: "This collection is fully on-chain, truly immutable.",
    difficulty: "medium",
    distractors: [
      "An off-chain NFT with metadata on IPFS",
      "A regular ERC-20 token",
      "A governance token"
    ]
  },
  {
    id: "medium-214",
    term: "Dynamic NFT",
    category: "NFT",
    definition: "An NFT whose appearance or properties can change based on external data or conditions.",
    useCase: "Owning a dynamic NFT that evolves based on game progress.",
    trenchExample: "My dynamic NFT just leveled up, looks way cooler now.",
    difficulty: "medium",
    distractors: [
      "A static image NFT",
      "A fungible token",
      "A governance token"
    ]
  },
  {
    id: "medium-215",
    term: "Soulbound Token",
    category: "NFT",
    definition: "A non-transferable NFT that represents identity, achievements, or credentials.",
    useCase: "Receiving a soulbound token for attending a conference or completing a course.",
    trenchExample: "Got a soulbound badge for being an early contributor.",
    difficulty: "medium",
    distractors: [
      "A tradable NFT",
      "A fungible token",
      "A governance token"
    ]
  },
  {
    id: "medium-216",
    term: "Order Book DEX",
    category: "Exchange",
    definition: "A decentralized exchange that uses traditional order books instead of automated market makers.",
    useCase: "Trading on Serum or dYdX with limit orders on an order book.",
    trenchExample: "Finally using a real order book DEX, limit orders actually work.",
    difficulty: "medium",
    distractors: [
      "An AMM-based DEX",
      "A centralized exchange",
      "An NFT marketplace"
    ]
  },
  {
    id: "medium-217",
    term: "Spot Trading",
    category: "Exchange",
    definition: "Buying and selling cryptocurrencies for immediate delivery at the current market price.",
    useCase: "Doing spot trading on Binance to actually own the coins.",
    trenchExample: "Sticking to spot trading only, no more leverage for me.",
    difficulty: "medium",
    distractors: [
      "Futures or perpetual trading",
      "Options trading",
      "NFT trading"
    ]
  },
  {
    id: "medium-218",
    term: "Margin Trading",
    category: "Exchange",
    definition: "Trading with borrowed funds from the exchange to increase position size.",
    useCase: "Opening a margin position with 5x leverage on Binance.",
    trenchExample: "Margin called on my 10x position, painful.",
    difficulty: "medium",
    distractors: [
      "Spot trading without borrowing",
      "Futures trading",
      "Staking for yield"
    ]
  },
  {
    id: "medium-219",
    term: "KYC",
    category: "Exchange",
    definition: "Know Your Customer — the identity verification process required by centralized platforms.",
    useCase: "Completing KYC on Coinbase to unlock higher withdrawal limits.",
    trenchExample: "Had to do KYC again for the new CEX, annoying but necessary.",
    difficulty: "medium",
    distractors: [
      "A gas fee optimization",
      "A token standard",
      "A governance vote"
    ]
  },
  {
    id: "medium-220",
    term: "Custodial Wallet",
    category: "Security",
    definition: "A wallet where a third party holds your private keys.",
    useCase: "Using a custodial wallet on Coinbase for convenience.",
    trenchExample: "Not your keys not your coins — moved everything out of custodial.",
    difficulty: "medium",
    distractors: [
      "A non-custodial self-custody wallet",
      "A hardware wallet",
      "A paper wallet"
    ]
  },
  {
    id: "medium-221",
    term: "Non-Custodial",
    category: "Security",
    definition: "A wallet or service where you fully control your own private keys.",
    useCase: "Using Metamask or a hardware wallet as a non-custodial solution.",
    trenchExample: "Always use non-custodial wallets, not your keys not your coins.",
    difficulty: "medium",
    distractors: [
      "A custodial exchange wallet",
      "A shared multisig",
      "A company-managed wallet"
    ]
  },
  {
    id: "medium-222",
    term: "Social Recovery",
    category: "Security",
    definition: "A wallet recovery method that uses trusted friends or guardians instead of a seed phrase.",
    useCase: "Setting up social recovery on a smart wallet for easier backup.",
    trenchExample: "Social recovery is actually useful, no more seed phrase anxiety.",
    difficulty: "medium",
    distractors: [
      "Traditional seed phrase recovery",
      "Hardware wallet backup",
      "Exchange account recovery"
    ]
  },
  {
    id: "medium-223",
    term: "MPC Wallet",
    category: "Security",
    definition: "Multi-Party Computation wallet that splits your private key across multiple devices.",
    useCase: "Using an MPC wallet for better security without a single point of failure.",
    trenchExample: "MPC wallet feels much safer than traditional seed phrases.",
    difficulty: "medium",
    distractors: [
      "A single private key wallet",
      "A paper wallet",
      "A browser extension wallet"
    ]
  },
  {
    id: "medium-224",
    term: "Burn Mechanism",
    category: "Tokenomics",
    definition: "A system where tokens are permanently removed from circulation to reduce supply.",
    useCase: "A project burning a percentage of transaction fees.",
    trenchExample: "This token has a strong burn mechanism, supply is shrinking fast.",
    difficulty: "medium",
    distractors: [
      "A token minting mechanism",
      "A staking reward system",
      "A vesting schedule"
    ]
  },
  {
    id: "medium-225",
    term: "Deflationary Token",
    category: "Tokenomics",
    definition: "A token designed to decrease in supply over time through burning or other mechanisms.",
    useCase: "Holding a deflationary token that burns on every transaction.",
    trenchExample: "This deflationary token keeps burning, good for long term holders.",
    difficulty: "medium",
    distractors: [
      "An inflationary token",
      "A stablecoin",
      "A governance token only"
    ]
  },
  {
    id: "medium-226",
    term: "Max Supply",
    category: "Tokenomics",
    definition: "The absolute maximum number of tokens that will ever exist.",
    useCase: "Bitcoin having a max supply of 21 million coins.",
    trenchExample: "Low max supply, this could actually be scarce.",
    difficulty: "medium",
    distractors: [
      "Current circulating supply",
      "Daily trading volume",
      "Number of holders"
    ]
  },
  {
    id: "medium-227",
    term: "Circulating Supply",
    category: "Tokenomics",
    definition: "The amount of tokens currently available in the market and tradable.",
    useCase: "Calculating real market cap using circulating supply.",
    trenchExample: "High circulating supply already, less room to grow.",
    difficulty: "medium",
    distractors: [
      "Maximum possible supply",
      "Daily trading volume",
      "Total locked tokens"
    ]
  },
  {
    id: "medium-228",
    term: "Fully Diluted Valuation",
    category: "Market",
    definition: "The market capitalization if all tokens (including locked and future supply) were circulating.",
    useCase: "Comparing FDV to current market cap before investing.",
    trenchExample: "FDV is 10x higher than current MC, be careful.",
    difficulty: "medium",
    distractors: [
      "Current market capitalization",
      "Daily trading volume",
      "Total value locked"
    ]
  },
  {
    id: "medium-229",
    term: "Vesting Schedule",
    category: "Tokenomics",
    definition: "A timeline that controls when locked tokens become available to team or investors.",
    useCase: "Checking a project's vesting schedule before buying.",
    trenchExample: "Team tokens unlock next quarter, watch for selling pressure.",
    difficulty: "medium",
    distractors: [
      "Instant token distribution",
      "Staking reward timeline",
      "Governance voting period"
    ]
  },
  {
    id: "medium-230",
    term: "Cliff",
    category: "Tokenomics",
    definition: "A period where no tokens are released, followed by a large unlock.",
    useCase: "A 1-year cliff before team tokens start vesting.",
    trenchExample: "Team cliff ends in 3 months, big unlock coming.",
    difficulty: "medium",
    distractors: [
      "Linear vesting",
      "Instant unlock",
      "Staking lock period"
    ]
  },
  {
    id: "medium-231",
    term: "Linear Vesting",
    category: "Tokenomics",
    definition: "Tokens released gradually at a constant rate over time.",
    useCase: "Team tokens vesting linearly over 24 months.",
    trenchExample: "This project has linear vesting, much fairer.",
    difficulty: "medium",
    distractors: [
      "Cliff vesting",
      "Instant unlock",
      "No vesting"
    ]
  },
  {
    id: "medium-232",
    term: "Token Unlock",
    category: "Tokenomics",
    definition: "The event when previously locked tokens become tradable.",
    useCase: "Preparing for a large token unlock that could increase selling pressure.",
    trenchExample: "Big token unlock tomorrow, price might dump.",
    difficulty: "medium",
    distractors: [
      "A token burn event",
      "A staking reward distribution",
      "A new listing"
    ]
  },
  {
    id: "medium-233",
    term: "Inflation Rate",
    category: "Tokenomics",
    definition: "The rate at which new tokens are created and added to the total supply.",
    useCase: "A token with high inflation rate losing value over time.",
    trenchExample: "This token has crazy inflation, bad for holders.",
    difficulty: "medium",
    distractors: [
      "Deflation rate",
      "Burn rate",
      "Trading volume"
    ]
  },
  {
    id: "medium-234",
    term: "Buyback",
    category: "Tokenomics",
    definition: "When a project uses profits to buy back and remove its own tokens from circulation.",
    useCase: "A protocol using revenue for token buybacks and burns.",
    trenchExample: "They just did a big buyback, chart looking bullish.",
    difficulty: "medium",
    distractors: [
      "A token distribution event",
      "A new token mint",
      "A staking reward"
    ]
  },
  {
    id: "medium-235",
    term: "Revenue Share",
    category: "Tokenomics",
    definition: "A model where protocol revenue is distributed to token holders.",
    useCase: "Earning real yield through revenue share on a DeFi protocol.",
    trenchExample: "This token actually shares real revenue, not just emissions.",
    difficulty: "medium",
    distractors: [
      "Inflationary rewards",
      "A one-time airdrop",
      "Staking rewards only"
    ]
  },
  {
    id: "medium-236",
    term: "Fair Launch",
    category: "Tokenomics",
    definition: "A token launch with no pre-mine, no VC allocation, and equal opportunity for everyone.",
    useCase: "Participating in a fair launch on a decentralized platform.",
    trenchExample: "This was a proper fair launch, no team allocation dump.",
    difficulty: "medium",
    distractors: [
      "A VC-backed launch",
      "A pre-mine launch",
      "A private sale launch"
    ]
  },
  {
    id: "medium-237",
    term: "Rug Pull",
    category: "Security",
    definition: "When project creators suddenly remove liquidity or abandon the project after raising funds.",
    useCase: "Losing money after a new token's team rugged the liquidity pool.",
    trenchExample: "Got rugged again, devs pulled liquidity at launch.",
    difficulty: "medium",
    distractors: [
      "A successful fair launch",
      "A community-driven project",
      "A temporary liquidity issue"
    ]
  },
  {
    id: "medium-238",
    term: "Exit Scam",
    category: "Security",
    definition: "When project founders take investor money and disappear.",
    useCase: "A team doing an exit scam after hyping their token.",
    trenchExample: "Classic exit scam, founders gone with the money.",
    difficulty: "medium",
    distractors: [
      "A legitimate project exit",
      "A community takeover",
      "A planned token burn"
    ]
  },
  {
    id: "medium-239",
    term: "Honeypot",
    category: "Security",
    definition: "A scam token that looks normal but prevents users from selling.",
    useCase: "Buying a token that turned out to be a honeypot and couldn't sell.",
    trenchExample: "This token is a honeypot, can't sell my bag.",
    difficulty: "medium",
    distractors: [
      "A legitimate high-yield token",
      "A fair launch token",
      "A community token"
    ]
  },
  {
    id: "medium-240",
    term: "Dev Wallet",
    category: "Security",
    definition: "A wallet controlled by the project developers, often containing large token allocations.",
    useCase: "Checking if the dev wallet is selling tokens after launch.",
    trenchExample: "Dev wallet just dumped 5%, not looking good.",
    difficulty: "medium",
    distractors: [
      "A community treasury wallet",
      "A liquidity pool wallet",
      "A user reward wallet"
    ]
  },
  {
    id: "medium-241",
    term: "Liquidity Lock",
    category: "Security",
    definition: "Locking liquidity provider tokens for a set period to prevent rug pulls.",
    useCase: "Checking if a new token has locked liquidity before buying.",
    trenchExample: "Liquidity locked for 1 year, feels safer.",
    difficulty: "medium",
    distractors: [
      "Unlocked liquidity",
      "Burned liquidity",
      "Dynamic liquidity"
    ]
  },
  {
    id: "medium-242",
    term: "Contract Renounced",
    category: "Security",
    definition: "When the contract owner gives up all control by renouncing ownership.",
    useCase: "A project renouncing contract ownership to build trust.",
    trenchExample: "Contract renounced, can't be rugged by devs anymore.",
    difficulty: "medium",
    distractors: [
      "Contract with full owner control",
      "Upgradable contract",
      "Proxy contract"
    ]
  },
  {
    id: "medium-243",
    term: "Audit",
    category: "Security",
    definition: "A professional security review of smart contract code by experts.",
    useCase: "Only investing in projects that passed a reputable audit.",
    trenchExample: "Audit by top firm, feeling much safer aping in.",
    difficulty: "medium",
    distractors: [
      "A marketing campaign",
      "A community review",
      "A price prediction"
    ]
  },
  {
    id: "medium-244",
    term: "Bug Bounty",
    category: "Security",
    definition: "A program that rewards people for finding and reporting security vulnerabilities.",
    useCase: "Submitting a critical vulnerability to a protocol's bug bounty.",
    trenchExample: "Found a bug and got paid through their bounty program.",
    difficulty: "medium",
    distractors: [
      "A liquidity mining reward",
      "An airdrop",
      "A staking incentive"
    ]
  },
  {
    id: "medium-245",
    term: "Immutable",
    category: "Blockchain",
    definition: "Once data is written to the blockchain, it cannot be changed or deleted.",
    useCase: "Relying on immutable smart contracts for trustless applications.",
    trenchExample: "Code is immutable, no going back after deployment.",
    difficulty: "medium",
    distractors: [
      "Upgradable contracts",
      "Mutable databases",
      "Centralized servers"
    ]
  },
  {
    id: "medium-246",
    term: "Transparency",
    category: "Blockchain",
    definition: "The ability for anyone to view all transactions and contract code on the blockchain.",
    useCase: "Verifying a project's claims by checking on-chain data.",
    trenchExample: "Crypto is all about transparency, everything is public.",
    difficulty: "medium",
    distractors: [
      "Privacy-focused chains",
      "Centralized systems",
      "Off-chain data"
    ]
  },
  {
    id: "medium-247",
    term: "Permissionless",
    category: "Blockchain",
    definition: "A system where anyone can participate without needing approval from a central authority.",
    useCase: "Anyone can deploy a smart contract or use a permissionless protocol.",
    trenchExample: "Love how permissionless DeFi is, no gatekeepers.",
    difficulty: "medium",
    distractors: [
      "KYC-required platforms",
      "Private permissioned chains",
      "Centralized services"
    ]
  },
  {
    id: "medium-248",
    term: "Trustless",
    category: "Blockchain",
    definition: "A system where participants don't need to trust each other or intermediaries.",
    useCase: "Using trustless DeFi instead of trusting banks or companies.",
    trenchExample: "Trustless is the biggest advantage of crypto.",
    difficulty: "medium",
    distractors: [
      "Systems that require trust",
      "Centralized platforms",
      "Permissioned networks"
    ]
  },
  {
    id: "medium-249",
    term: "Censorship Resistance",
    category: "Blockchain",
    definition: "The property that makes it difficult for any single party to block or control transactions.",
    useCase: "Bitcoin being censorship resistant during political turmoil.",
    trenchExample: "This chain is actually censorship resistant, tx went through.",
    difficulty: "medium",
    distractors: [
      "Centralized control",
      "Permissioned access",
      "KYC requirements"
    ]
  },
  {
    id: "medium-250",
    term: "Sybil Attack",
    category: "Security",
    definition: "An attack where one entity creates many fake identities to gain disproportionate influence.",
    useCase: "A project defending against Sybil attacks in their airdrop distribution.",
    trenchExample: "They implemented good Sybil resistance for the airdrop.",
    difficulty: "medium",
    distractors: [
      "A 51% attack",
      "A reentrancy attack",
      "A phishing attack"
    ]
  },
    {
    id: "medium-251",
    term: "51% Attack",
    category: "Security",
    definition: "An attack where a group gains control of more than half the network's computing power or staked tokens to manipulate the blockchain.",
    useCase: "A 51% attack on a small Proof of Work coin allowing double-spending.",
    trenchExample: "This small chain just suffered a 51% attack, transactions being reversed.",
    difficulty: "medium",
    distractors: [
      "A governance takeover in a DAO",
      "A flash loan exploit on DeFi",
      "A Sybil attack on airdrops"
    ]
  },
  {
    id: "medium-252",
    term: "Double Spending",
    category: "Security",
    definition: "Trying to spend the same cryptocurrency tokens more than once.",
    useCase: "An attacker attempting double spending during a 51% attack.",
    trenchExample: "They tried double spending but the network rejected it.",
    difficulty: "medium",
    distractors: [
      "Sending the same transaction twice by mistake",
      "Splitting your tokens across two wallets",
      "Using the same collateral for multiple loans"
    ]
  },
  {
    id: "medium-253",
    term: "Eclipse Attack",
    category: "Security",
    definition: "An attack where an attacker isolates a node from the rest of the network to feed it false information.",
    useCase: "A node being eclipsed and accepting invalid blocks.",
    trenchExample: "My node got eclipsed, had wrong chain data for a while.",
    difficulty: "medium",
    distractors: [
      "A network congestion event",
      "A validator going offline",
      "A gas spike attack"
    ]
  },
  {
    id: "medium-254",
    term: "Nothing at Stake",
    category: "Consensus",
    definition: "A problem in early Proof of Stake where validators can vote on multiple chain histories without penalty.",
    useCase: "Understanding the Nothing at Stake issue that led to slashing in modern PoS.",
    trenchExample: "Early PoS had nothing at stake problem, that's why slashing exists now.",
    difficulty: "medium",
    distractors: [
      "A staking reward distribution",
      "A token burning mechanism",
      "A liquidity crisis"
    ]
  },
  {
    id: "medium-255",
    term: "Long Range Attack",
    category: "Consensus",
    definition: "An attack where a validator with old stake creates an alternative blockchain history from the genesis block.",
    useCase: "Protecting against long range attacks using checkpoints in Proof of Stake.",
    trenchExample: "Long range attack possible on chains without strong checkpoints.",
    difficulty: "medium",
    distractors: [
      "A short-term price manipulation",
      "A flash loan attack",
      "A governance proposal attack"
    ]
  },
  {
    id: "medium-256",
    term: "Byzantine Fault Tolerance",
    category: "Consensus",
    definition: "The ability of a network to reach agreement even when some nodes are faulty or malicious.",
    useCase: "Ethereum using BFT mechanisms in its Proof of Stake consensus.",
    trenchExample: "BFT makes the network resistant to bad actors.",
    difficulty: "medium",
    distractors: [
      "A type of Layer 2 scaling",
      "A token distribution model",
      "A security audit standard"
    ]
  },
  {
    id: "medium-257",
    term: "Gas Optimization",
    category: "Development",
    definition: "Writing smart contract code in ways that reduce the gas cost of transactions.",
    useCase: "Using uint256 instead of smaller types or avoiding storage writes for gas optimization.",
    trenchExample: "Saved 40% gas after optimizing the contract.",
    difficulty: "medium",
    distractors: [
      "Increasing transaction fees",
      "A security enhancement",
      "A new token standard"
    ]
  },
  {
    id: "medium-258",
    term: "Immutable Contract",
    category: "Development",
    definition: "A smart contract whose code cannot be changed after deployment.",
    useCase: "Deploying critical contracts as immutable to build user trust.",
    trenchExample: "This contract is immutable, no more upgrade risks.",
    difficulty: "medium",
    distractors: [
      "An upgradeable proxy contract",
      "A multisig controlled contract",
      "A test contract"
    ]
  },
  {
    id: "medium-259",
    term: "Upgradable Contract",
    category: "Development",
    definition: "A smart contract whose logic can be updated through a proxy pattern.",
    useCase: "Using upgradeable contracts to fix bugs after deployment.",
    trenchExample: "They upgraded the contract via proxy, new features added.",
    difficulty: "medium",
    distractors: [
      "A fully immutable contract",
      "A simple token contract",
      "A liquidity pool"
    ]
  },
  {
    id: "medium-260",
    term: "IPFS",
    category: "Infrastructure",
    definition: "InterPlanetary File System — a decentralized way to store and share files.",
    useCase: "Storing NFT metadata and images on IPFS for permanence.",
    trenchExample: "Pinning the metadata on IPFS so it never goes down.",
    difficulty: "medium",
    distractors: [
      "A blockchain explorer",
      "A price oracle",
      "A Layer 2 chain"
    ]
  },
  {
    id: "medium-261",
    term: "Arweave",
    category: "Infrastructure",
    definition: "A blockchain designed for permanent and cheap data storage.",
    useCase: "Storing NFT data or application files permanently on Arweave.",
    trenchExample: "Uploaded metadata to Arweave for true permanence.",
    difficulty: "medium",
    distractors: [
      "A temporary file hosting service",
      "A Layer 2 scaling solution",
      "A cross-chain bridge"
    ]
  },
  {
    id: "medium-262",
    term: "ENS",
    category: "Infrastructure",
    definition: "Ethereum Name Service — a decentralized domain name system for wallets and websites.",
    useCase: "Registering vitalik.eth instead of using long wallet addresses.",
    trenchExample: "Just got myname.eth, much cleaner than the 0x address.",
    difficulty: "medium",
    distractors: [
      "A new token standard",
      "A Layer 2 chain",
      "A governance platform"
    ]
  },
  {
    id: "medium-263",
    term: "Decentralized Identity",
    category: "Infrastructure",
    definition: "Self-owned digital identity that users control without relying on big companies.",
    useCase: "Using decentralized identity for logging into dApps without passwords.",
    trenchExample: "Finally using decentralized identity, no more KYC everywhere.",
    difficulty: "medium",
    distractors: [
      "Centralized login systems",
      "A new NFT collection",
      "A governance token"
    ]
  },
  {
    id: "medium-264",
    term: "Soulbound Token",
    category: "NFT",
    definition: "A non-transferable NFT used for identity, credentials, or reputation.",
    useCase: "Receiving a soulbound token proving you completed a course or attended an event.",
    trenchExample: "Got a soulbound achievement badge for being an early user.",
    difficulty: "medium",
    distractors: [
      "A tradable PFP NFT",
      "A fungible governance token",
      "A stablecoin"
    ]
  },
  {
    id: "medium-265",
    term: "Dynamic NFT",
    category: "NFT",
    definition: "An NFT that can change its appearance or properties based on external data or conditions.",
    useCase: "Owning a character NFT that levels up in a blockchain game.",
    trenchExample: "My dynamic NFT just evolved after the last quest.",
    difficulty: "medium",
    distractors: [
      "A static image NFT",
      "A regular ERC-20 token",
      "A governance token"
    ]
  },
  {
    id: "medium-266",
    term: "Rarity Ranking",
    category: "NFT",
    definition: "A scoring system that determines how rare an NFT is within its collection based on traits.",
    useCase: "Checking rarity ranking before buying a PFP.",
    trenchExample: "This NFT has top 0.5% rarity, definitely a keeper.",
    difficulty: "medium",
    distractors: [
      "Current floor price",
      "Number of previous owners",
      "Minting timestamp"
    ]
  },
  {
    id: "medium-267",
    term: "Trait",
    category: "NFT",
    definition: "Individual characteristics that make up an NFT's appearance and rarity.",
    useCase: "Looking for NFTs with rare traits like laser eyes or special backgrounds.",
    trenchExample: "Got one with the ultra rare trait, jackpot.",
    difficulty: "medium",
    distractors: [
      "The NFT image itself",
      "The smart contract address",
      "The transaction hash"
    ]
  },
  {
    id: "medium-268",
    term: "Metadata",
    category: "NFT",
    definition: "The JSON file containing an NFT's name, description, image link, and attributes.",
    useCase: "Updating or hosting NFT metadata on decentralized storage.",
    trenchExample: "Metadata reveal was mid, not worth the hype.",
    difficulty: "medium",
    distractors: [
      "The actual NFT image",
      "The smart contract code",
      "The wallet address"
    ]
  },
  {
    id: "medium-269",
    term: "Royalties",
    category: "NFT",
    definition: "Automatic percentage payments to the original creator on every secondary sale.",
    useCase: "Earning ongoing royalties from your NFT collection on Opensea.",
    trenchExample: "Just received royalties from 3 sales this week, nice.",
    difficulty: "medium",
    distractors: [
      "One-time minting fees",
      "Gas fees for transactions",
      "Platform trading fees"
    ]
  },
  {
    id: "medium-270",
    term: "Blur",
    category: "NFT",
    definition: "A professional NFT marketplace known for advanced trading tools and low fees.",
    useCase: "Sweeping NFTs or placing bids on Blur during fast market moves.",
    trenchExample: "Swept the floor on Blur in one click, love the tools.",
    difficulty: "medium",
    distractors: [
      "A DeFi lending protocol",
      "A Layer 2 blockchain",
      "A governance platform"
    ]
  },
  {
    id: "medium-271",
    term: "Order Book",
    category: "Exchange",
    definition: "A live list showing all buy and sell orders at different price levels.",
    useCase: "Analyzing order book depth on a DEX before executing a large trade.",
    trenchExample: "Order book is stacked on bids, feeling bullish.",
    difficulty: "medium",
    distractors: [
      "An AMM liquidity pool",
      "A wallet balance overview",
      "A price chart"
    ]
  },
  {
    id: "medium-272",
    term: "Limit Order",
    category: "Exchange",
    definition: "An order to buy or sell at a specific price you choose.",
    useCase: "Placing a limit buy order below current market price.",
    trenchExample: "Limit order filled perfectly at support level.",
    difficulty: "medium",
    distractors: [
      "Market order",
      "Stop loss order",
      "A staking transaction"
    ]
  },
  {
    id: "medium-273",
    term: "Stop Loss",
    category: "Exchange",
    definition: "An automatic order that sells your position if the price drops to a certain level.",
    useCase: "Setting a stop loss to protect a leveraged trade.",
    trenchExample: "Thank god I had stop loss, saved me from liquidation.",
    difficulty: "medium",
    distractors: [
      "Take profit order",
      "Limit buy order",
      "A manual sell"
    ]
  },
  {
    id: "medium-274",
    term: "Take Profit",
    category: "Exchange",
    definition: "An automatic order that sells your position when it reaches a target profit level.",
    useCase: "Setting take profit at 2x on a leveraged long position.",
    trenchExample: "Take profit hit, sold half my position.",
    difficulty: "medium",
    distractors: [
      "Stop loss order",
      "Limit buy order",
      "A staking reward claim"
    ]
  },
  {
    id: "medium-275",
    term: "Leverage",
    category: "Market",
    definition: "Borrowing funds to increase the size of your trading position.",
    useCase: "Trading with 10x leverage on perpetual futures.",
    trenchExample: "Went 25x leverage, heart is pumping.",
    difficulty: "medium",
    distractors: [
      "Spot trading without borrowing",
      "Staking for yield",
      "Providing liquidity"
    ]
  },
  {
    id: "medium-276",
    term: "Liquidation",
    category: "Market",
    definition: "When a leveraged position is automatically closed because it reached the liquidation price.",
    useCase: "Getting liquidated after a sudden price move against your position.",
    trenchExample: "Got liquidated at 22x, lost the whole margin.",
    difficulty: "medium",
    distractors: [
      "Taking manual profit",
      "A successful trade",
      "A staking reward"
    ]
  },
  {
    id: "medium-277",
    term: "Funding Rate",
    category: "Market",
    definition: "Periodic payments between long and short traders in perpetual contracts.",
    useCase: "Earning positive funding while holding a long position.",
    trenchExample: "Funding rate paying me every hour, free money.",
    difficulty: "medium",
    distractors: [
      "Daily interest on spot margin",
      "Gas fees",
      "Staking rewards"
    ]
  },
  {
    id: "medium-278",
    term: "Basis",
    category: "Market",
    definition: "The difference between the spot price and the futures/perpetual price.",
    useCase: "Trading the basis in a cash and carry strategy.",
    trenchExample: "Basis is in contango, good for carry trade.",
    difficulty: "medium",
    distractors: [
      "Current market price",
      "Daily trading volume",
      "Total supply"
    ]
  },
  {
    id: "medium-279",
    term: "Contango",
    category: "Market",
    definition: "When futures price is higher than the current spot price.",
    useCase: "Profiting from contango in a basis trade.",
    trenchExample: "Market in contango, carry trade printing.",
    difficulty: "medium",
    distractors: [
      "Backwardation",
      "Sideways market",
      "High volatility"
    ]
  },
  {
    id: "medium-280",
    term: "Backwardation",
    category: "Market",
    definition: "When futures price is lower than the current spot price.",
    useCase: "Seeing backwardation during strong market demand.",
    trenchExample: "Market flipped to backwardation, bullish signal.",
    difficulty: "medium",
    distractors: [
      "Contango",
      "Sideways movement",
      "Low volatility"
    ]
  },
  {
    id: "medium-281",
    term: "Open Interest",
    category: "Market",
    definition: "The total number of outstanding derivative contracts that have not been settled.",
    useCase: "Watching rising open interest during a price move.",
    trenchExample: "Open interest spiking with price, strong conviction.",
    difficulty: "medium",
    distractors: [
      "Daily trading volume",
      "Total market cap",
      "Number of holders"
    ]
  },
  {
    id: "medium-282",
    term: "Implied Volatility",
    category: "Market",
    definition: "The market's forecast of how much the price is expected to move.",
    useCase: "High implied volatility before major news events.",
    trenchExample: "IV is sky high before the announcement.",
    difficulty: "medium",
    distractors: [
      "Historical price movement",
      "Current price",
      "Trading volume"
    ]
  },
  {
    id: "medium-283",
    term: "Delta",
    category: "Market",
    definition: "How much an option's price changes when the underlying asset moves.",
    useCase: "Managing delta in options trading for hedging.",
    trenchExample: "My position delta is neutral now.",
    difficulty: "medium",
    distractors: [
      "Total position size",
      "Leverage ratio",
      "Funding rate"
    ]
  },
  {
    id: "medium-284",
    term: "Gamma",
    category: "Market",
    definition: "The rate of change of delta relative to the underlying asset's price.",
    useCase: "Using gamma to understand how fast delta changes in options.",
    trenchExample: "High gamma near expiry, position moving fast.",
    difficulty: "medium",
    distractors: [
      "Price direction",
      "Volatility measure",
      "Time decay"
    ]
  },
  {
    id: "medium-285",
    term: "Theta",
    category: "Market",
    definition: "The rate at which an option loses value as time passes.",
    useCase: "Selling options to collect theta decay.",
    trenchExample: "Theta gang eating good this week.",
    difficulty: "medium",
    distractors: [
      "Price movement",
      "Volatility",
      "Leverage effect"
    ]
  },
  {
    id: "medium-286",
    term: "Vega",
    category: "Market",
    definition: "How much an option's price changes when volatility changes.",
    useCase: "Trading vega when expecting big volatility moves.",
    trenchExample: "Long vega before the news, volatility exploded.",
    difficulty: "medium",
    distractors: [
      "Price direction",
      "Time decay",
      "Delta exposure"
    ]
  },
  {
    id: "medium-287",
    term: "Options",
    category: "Market",
    definition: "Contracts giving the right, but not obligation, to buy or sell an asset at a set price.",
    useCase: "Buying call options to bet on price increase with limited risk.",
    trenchExample: "Bought weekly calls, hoping for a big move.",
    difficulty: "medium",
    distractors: [
      "Spot trading",
      "Perpetual futures",
      "NFTs"
    ]
  },
  {
    id: "medium-288",
    term: "Call Option",
    category: "Market",
    definition: "An option that gives the right to buy an asset at a set price.",
    useCase: "Buying call options expecting Bitcoin to rise.",
    trenchExample: "My calls are printing after the pump.",
    difficulty: "medium",
    distractors: [
      "Put option",
      "Spot long",
      "Perpetual short"
    ]
  },
  {
    id: "medium-289",
    term: "Put Option",
    category: "Market",
    definition: "An option that gives the right to sell an asset at a set price.",
    useCase: "Buying put options to profit from or hedge against a price drop.",
    trenchExample: "Puts saved my portfolio during the crash.",
    difficulty: "medium",
    distractors: [
      "Call option",
      "Spot short",
      "Perpetual long"
    ]
  },
  {
    id: "medium-290",
    term: "Strike Price",
    category: "Market",
    definition: "The fixed price at which an option can be exercised.",
    useCase: "Buying calls with strike price below current market price.",
    trenchExample: "My strike is deep ITM, already profitable.",
    difficulty: "medium",
    distractors: [
      "Current market price",
      "Liquidation price",
      "Entry price"
    ]
  },
  {
    id: "medium-291",
    term: "Expiration",
    category: "Market",
    definition: "The date when an options contract ends and can no longer be exercised.",
    useCase: "Managing positions before weekly options expiration.",
    trenchExample: "Options expiring this Friday, need to decide.",
    difficulty: "medium",
    distractors: [
      "Perpetual contracts",
      "Staking lock period",
      "Token vesting date"
    ]
  },
  {
    id: "medium-292",
    term: "In the Money",
    category: "Market",
    definition: "When an option has intrinsic value (profitable if exercised now).",
    useCase: "My call option is deep in the money after the pump.",
    trenchExample: "All my calls are ITM, feeling good.",
    difficulty: "medium",
    distractors: [
      "Out of the money",
      "At the money",
      "Expired option"
    ]
  },
  {
    id: "medium-293",
    term: "Out of the Money",
    category: "Market",
    definition: "When an option has no intrinsic value (not profitable if exercised now).",
    useCase: "Buying cheap out of the money calls for high risk/high reward.",
    trenchExample: "My OTM calls are still worthless, need a big move.",
    difficulty: "medium",
    distractors: [
      "In the money",
      "At the money",
      "Expired"
    ]
  },
  {
    id: "medium-294",
    term: "At the Money",
    category: "Market",
    definition: "When an option's strike price is very close to the current market price.",
    useCase: "Trading at the money options for high gamma exposure.",
    trenchExample: "ATM options have the highest premium right now.",
    difficulty: "medium",
    distractors: [
      "In the money",
      "Out of the money",
      "Deep in the money"
    ]
  },
  {
    id: "medium-295",
    term: "Time Decay",
    category: "Market",
    definition: "The reduction in an option's value as expiration approaches.",
    useCase: "Selling options to benefit from time decay.",
    trenchExample: "Theta is eating my long options fast near expiry.",
    difficulty: "medium",
    distractors: [
      "Price movement",
      "Volatility change",
      "Delta exposure"
    ]
  },
  {
    id: "medium-296",
    term: "Implied Volatility",
    category: "Market",
    definition: "The market's expectation of future price movement reflected in option prices.",
    useCase: "Trading options when implied volatility is high or low.",
    trenchExample: "IV crushed after the news, good time to sell options.",
    difficulty: "medium",
    distractors: [
      "Historical volatility",
      "Current price",
      "Trading volume"
    ]
  },
  {
    id: "medium-297",
    term: "Volatility Smile",
    category: "Market",
    definition: "The pattern where implied volatility is higher for options far from the current price.",
    useCase: "Observing volatility smile before major events.",
    trenchExample: "Volatility smile is steep, market expects big moves.",
    difficulty: "medium",
    distractors: [
      "A price chart pattern",
      "A volume indicator",
      "A funding rate curve"
    ]
  },
  {
    id: "medium-298",
    term: "Black-Scholes",
    category: "Market",
    definition: "A mathematical model used to calculate theoretical option prices.",
    useCase: "Using Black-Scholes to value options in traditional finance.",
    trenchExample: "Black-Scholes doesn't work well in crypto due to high volatility.",
    difficulty: "medium",
    distractors: [
      "A consensus algorithm",
      "A tokenomics model",
      "A Layer 2 solution"
    ]
  },
  {
    id: "medium-299",
    term: "Greeks",
    category: "Market",
    definition: "The risk measures (Delta, Gamma, Theta, Vega, Rho) used in options trading.",
    useCase: "Managing portfolio Greeks to stay delta neutral.",
    trenchExample: "My Greeks are balanced now, low risk.",
    difficulty: "medium",
    distractors: [
      "Token standards",
      "Consensus rules",
      "Gas optimization techniques"
    ]
  },
  {
    id: "medium-300",
    term: "Rho",
    category: "Market",
    definition: "How much an option's price changes when interest rates change.",
    useCase: "Considering rho when holding long-term options.",
    trenchExample: "Rho effect is small in crypto but matters in traditional markets.",
    difficulty: "medium",
    distractors: [
      "Delta",
      "Gamma",
      "Theta"
    ]
  },
    {
    id: "medium-301",
    term: "Rho",
    category: "Market",
    definition: "The rate of change in an option's price relative to changes in interest rates.",
    useCase: "Considering rho when holding long-dated options in traditional markets.",
    trenchExample: "Rho barely matters in crypto but it's huge in TradFi options.",
    difficulty: "medium",
    distractors: [
      "Delta (price sensitivity)",
      "Gamma (delta change)",
      "Theta (time decay)"
    ]
  },
  {
    id: "medium-302",
    term: "Quadratic Voting",
    category: "Governance",
    definition: "A voting system where the cost of votes increases quadratically to reduce whale dominance.",
    useCase: "Using quadratic voting in a DAO to make small holders more influential.",
    trenchExample: "Switched to quadratic voting, whales have less control now.",
    difficulty: "medium",
    distractors: [
      "One token one vote system",
      "Delegated voting",
      "Snapshot off-chain voting"
    ]
  },
  {
    id: "medium-303",
    term: "Conviction Voting",
    category: "Governance",
    definition: "A voting mechanism where voting power increases the longer tokens are locked.",
    useCase: "Using conviction voting in DAO proposals for long-term aligned decisions.",
    trenchExample: "High conviction vote passed because they locked for months.",
    difficulty: "medium",
    distractors: [
      "Instant token-weighted voting",
      "Quadratic voting",
      "Simple majority voting"
    ]
  },
  {
    id: "medium-304",
    term: "Tenderly",
    category: "Development",
    definition: "A platform for simulating, debugging, and monitoring smart contract transactions.",
    useCase: "Simulating a complex transaction on Tenderly before sending it on-chain.",
    trenchExample: "Simulated on Tenderly first, caught a bug before it cost me money.",
    difficulty: "medium",
    distractors: [
      "A trading terminal",
      "A price oracle service",
      "A wallet security tool"
    ]
  },
  {
    id: "medium-305",
    term: "Remix IDE",
    category: "Development",
    definition: "A browser-based IDE for writing, testing, and deploying Solidity smart contracts.",
    useCase: "Using Remix to quickly prototype and test a new smart contract.",
    trenchExample: "Still using Remix for fast prototyping before moving to Hardhat.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 blockchain",
      "A DeFi protocol",
      "A security scanner"
    ]
  },
  {
    id: "medium-306",
    term: "Truffle",
    category: "Development",
    definition: "A popular Ethereum development framework for compiling, testing, and deploying contracts.",
    useCase: "Using Truffle to manage a full smart contract project with migrations.",
    trenchExample: "Truffle project setup is solid but Foundry is faster now.",
    difficulty: "medium",
    distractors: [
      "A testing library only",
      "A frontend framework",
      "A gas optimization tool"
    ]
  },
  {
    id: "medium-307",
    term: "Ganache",
    category: "Development",
    definition: "A local blockchain simulator for fast testing of Ethereum smart contracts.",
    useCase: "Running Ganache to test contracts locally with instant block times.",
    trenchExample: "Ganache is great for quick local testing and debugging.",
    difficulty: "medium",
    distractors: [
      "A live testnet",
      "A production blockchain",
      "A security audit tool"
    ]
  },
  {
    id: "medium-308",
    term: "Pedersen Commitment",
    category: "Cryptography",
    definition: "A cryptographic commitment scheme that allows hiding a value while being able to reveal it later.",
    useCase: "Using Pedersen commitments in zero-knowledge proof systems.",
    trenchExample: "Pedersen commitments used in this ZK circuit for privacy.",
    difficulty: "medium",
    distractors: [
      "A digital signature algorithm",
      "A hashing function",
      "A consensus mechanism"
    ]
  },
  {
    id: "medium-309",
    term: "Sharding",
    category: "Scaling",
    definition: "Splitting the blockchain into smaller pieces (shards) to process transactions in parallel.",
    useCase: "Ethereum's future plan to scale through sharding.",
    trenchExample: "Sharding will be the real scalability upgrade when it arrives.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 rollup solution",
      "A sidechain",
      "A state channel"
    ]
  },
  {
    id: "medium-310",
    term: "Tendermint",
    category: "Consensus",
    definition: "A Byzantine Fault Tolerant consensus engine used by many Cosmos SDK chains.",
    useCase: "Cosmos-based chains using Tendermint for fast finality.",
    trenchExample: "Tendermint gives really fast finality compared to Ethereum.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 scaling solution",
      "A token standard",
      "A security audit tool"
    ]
  },
  {
    id: "medium-311",
    term: "Casper FFG",
    category: "Consensus",
    definition: "The finality gadget used in Ethereum's Proof of Stake to provide economic finality.",
    useCase: "Validators participating in Casper FFG for block finalization.",
    trenchExample: "Casper FFG just finalized another epoch.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 consensus",
      "A tokenomics model",
      "A security protocol"
    ]
  },
  {
    id: "medium-312",
    term: "Data Availability Sampling",
    category: "Scaling",
    definition: "A technique where nodes only download small random samples of data to verify availability.",
    useCase: "Using DAS in danksharding for efficient data verification.",
    trenchExample: "DAS makes full danksharding actually possible.",
    difficulty: "medium",
    distractors: [
      "A full data download method",
      "A privacy technique",
      "A consensus algorithm"
    ]
  },
  {
    id: "medium-313",
    term: "KZG Commitment",
    category: "Cryptography",
    definition: "A polynomial commitment scheme used for efficient data availability in Ethereum scaling.",
    useCase: "Using KZG commitments for blob verification in danksharding.",
    trenchExample: "KZG commitments are key for the new blob transactions.",
    difficulty: "medium",
    distractors: [
      "A digital signature scheme",
      "A hashing algorithm",
      "A zero-knowledge proof"
    ]
  },
  {
    id: "medium-314",
    term: "PBS",
    category: "Infrastructure",
    definition: "Proposer-Builder Separation — separating block proposing from block building to reduce MEV centralization.",
    useCase: "Validators using PBS with MEV-Boost after the merge.",
    trenchExample: "PBS is working well, MEV is more distributed now.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 solution",
      "A token standard",
      "A governance model"
    ]
  },
  {
    id: "medium-315",
    term: "Crank",
    category: "Development",
    definition: "A mechanism that requires external calls to update contract state or trigger actions.",
    useCase: "A protocol using a crank to update price feeds or distribute rewards.",
    trenchExample: "Need to crank the contract to claim rewards.",
    difficulty: "medium",
    distractors: [
      "An automated keeper",
      "A governance proposal",
      "A flash loan"
    ]
  },
  {
    id: "medium-316",
    term: "Keeper",
    category: "Infrastructure",
    definition: "An automated bot or service that performs maintenance tasks on smart contracts.",
    useCase: "Using Gelato keepers to automatically compound yields or trigger liquidations.",
    trenchExample: "My keeper just triggered the liquidation, nice.",
    difficulty: "medium",
    distractors: [
      "A validator node",
      "A block builder",
      "A sequencer"
    ]
  },
  {
    id: "medium-317",
    term: "Gelato",
    category: "Infrastructure",
    definition: "A decentralized automation network for running smart contract keepers.",
    useCase: "Automating yield compounding using Gelato Network.",
    trenchExample: "Set up Gelato to auto-compound my vault.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 rollup",
      "A DEX aggregator",
      "A price oracle"
    ]
  },
  {
    id: "medium-318",
    term: "Chainlink Keepers",
    category: "Infrastructure",
    definition: "Decentralized automation service by Chainlink for triggering smart contract functions.",
    useCase: "Using Chainlink Keepers to automate liquidation checks.",
    trenchExample: "Chainlink Keeper just executed my upkeep function.",
    difficulty: "medium",
    distractors: [
      "A price feed oracle",
      "A cross-chain bridge",
      "A governance tool"
    ]
  },
  {
    id: "medium-319",
    term: "MEV Protection",
    category: "Security",
    definition: "Techniques and tools that help users avoid being exploited by MEV searchers.",
    useCase: "Using Flashbots Protect or private RPCs for MEV protection.",
    trenchExample: "Sent tx through Flashbots Protect, no sandwich this time.",
    difficulty: "medium",
    distractors: [
      "A gas optimization tool",
      "A security audit",
      "A wallet extension"
    ]
  },
  {
    id: "medium-320",
    term: "Private RPC",
    category: "Infrastructure",
    definition: "A private connection to a blockchain node that doesn't broadcast transactions to the public mempool.",
    useCase: "Using a private RPC to protect large trades from front-running.",
    trenchExample: "Switched to private RPC, no more front-running.",
    difficulty: "medium",
    distractors: [
      "A public mempool RPC",
      "A Layer 2 sequencer",
      "A price oracle"
    ]
  },
  {
    id: "medium-321",
    term: "Flashbots",
    category: "Infrastructure",
    definition: "A platform that allows users to send private transactions directly to validators to avoid public mempool risks.",
    useCase: "Using Flashbots to submit large trades without being sandwiched.",
    trenchExample: "Sent via Flashbots, no MEV attack this time.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 rollup",
      "A DEX aggregator",
      "A wallet security tool"
    ]
  },
  {
    id: "medium-322",
    term: "Dark Forest",
    category: "Game",
    definition: "A decentralized strategy game built on Ethereum where players explore and conquer planets.",
    useCase: "Playing Dark Forest and using zero-knowledge proofs for hidden information.",
    trenchExample: "Dark Forest is the best on-chain game, ZK tech is insane.",
    difficulty: "medium",
    distractors: [
      "A DeFi protocol",
      "A Layer 2 chain",
      "An NFT marketplace"
    ]
  },
  {
    id: "medium-323",
    term: "Fully On-Chain Game",
    category: "Development",
    definition: "A game where all logic, state, and assets exist directly on the blockchain.",
    useCase: "Playing a fully on-chain game like Dark Forest or Loot.",
    trenchExample: "Fully on-chain games are the real Web3 gaming.",
    difficulty: "medium",
    distractors: [
      "A game with off-chain servers",
      "A traditional mobile game",
      "An NFT collection only"
    ]
  },
  {
    id: "medium-324",
    term: "Autonomous World",
    category: "Development",
    definition: "A persistent, decentralized digital world that runs entirely on-chain with no central authority.",
    useCase: "Building or playing in autonomous worlds like those on Lattice.",
    trenchExample: "Autonomous worlds are the future of on-chain gaming.",
    difficulty: "medium",
    distractors: [
      "A centralized MMO",
      "A Layer 2 scaling solution",
      "A DeFi protocol"
    ]
  },
  {
    id: "medium-325",
    term: "Lattice",
    category: "Development",
    definition: "An open-source framework for building fully on-chain autonomous worlds and games.",
    useCase: "Using Lattice to develop a new on-chain strategy game.",
    trenchExample: "Building on Lattice, the ECS architecture is clean.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 rollup",
      "A DeFi lending protocol",
      "A security audit tool"
    ]
  },
  {
    id: "medium-326",
    term: "Dojo",
    category: "Development",
    definition: "A game engine for building high-performance on-chain games using Cairo on Starknet.",
    useCase: "Developing a game using the Dojo engine on Starknet.",
    trenchExample: "Dojo on Starknet is incredibly fast for on-chain games.",
    difficulty: "medium",
    distractors: [
      "A Solidity development tool",
      "A Layer 2 on Ethereum",
      "A governance platform"
    ]
  },
  {
    id: "medium-327",
    term: "Cairo",
    category: "Development",
    definition: "The programming language used for writing smart contracts on Starknet.",
    useCase: "Writing high-performance contracts and games in Cairo.",
    trenchExample: "Learning Cairo for Starknet development, it's different but powerful.",
    difficulty: "medium",
    distractors: [
      "A Solidity variant",
      "A Rust-based language",
      "A frontend framework"
    ]
  },
  {
    id: "medium-328",
    term: "Account Abstraction",
    category: "Development",
    definition: "Making smart contracts act as user accounts with custom validation logic.",
    useCase: "Creating gasless and social-login wallets using ERC-4337.",
    trenchExample: "Account abstraction finally makes Web3 UX usable.",
    difficulty: "medium",
    distractors: [
      "A new token standard",
      "A Layer 2 consensus",
      "A security feature"
    ]
  },
  {
    id: "medium-329",
    term: "Paymaster",
    category: "Development",
    definition: "A smart contract that sponsors gas fees for other users.",
    useCase: "A dApp using a paymaster so users can transact without holding native tokens.",
    trenchExample: "This dApp has a paymaster, I didn't need ETH for gas.",
    difficulty: "medium",
    distractors: [
      "A liquidity provider",
      "A block builder",
      "A validator"
    ]
  },
  {
    id: "medium-330",
    term: "Bundler",
    category: "Infrastructure",
    definition: "A service that aggregates UserOperations and submits them to the blockchain in account abstraction.",
    useCase: "Using a bundler to execute multiple actions in one gas-efficient transaction.",
    trenchExample: "Bundler included all my userops smoothly.",
    difficulty: "medium",
    distractors: [
      "A sequencer",
      "A block builder",
      "A validator"
    ]
  },
  {
    id: "medium-331",
    term: "UserOperation",
    category: "Development",
    definition: "A standardized transaction format used in ERC-4337 account abstraction.",
    useCase: "Sending UserOperations through a bundler for smart wallet interactions.",
    trenchExample: "My UserOp was bundled and executed perfectly.",
    difficulty: "medium",
    distractors: [
      "A normal Ethereum transaction",
      "A Layer 2 transaction",
      "A governance proposal"
    ]
  },
  {
    id: "medium-332",
    term: "Intent",
    category: "Development",
    definition: "A high-level user desire that solvers execute optimally on-chain.",
    useCase: "Expressing trading intent that solvers compete to fill best.",
    trenchExample: "Intent-based trading is the future, no more manual swaps.",
    difficulty: "medium",
    distractors: [
      "A direct transaction",
      "A limit order",
      "A governance vote"
    ]
  },
  {
    id: "medium-333",
    term: "Solver",
    category: "Infrastructure",
    definition: "An entity that finds the best execution path for user intents.",
    useCase: "Solvers competing to fill a user's trading intent on CowSwap.",
    trenchExample: "A solver just gave me the best price for my trade.",
    difficulty: "medium",
    distractors: [
      "A validator",
      "A block builder",
      "A sequencer"
    ]
  },
  {
    id: "medium-334",
    term: "CowSwap",
    category: "Exchange",
    definition: "An intent-based DEX that uses solvers to find the best prices and batch orders.",
    useCase: "Trading on CowSwap to get better prices and MEV protection.",
    trenchExample: "CowSwap gave me a better price than Uniswap again.",
    difficulty: "medium",
    distractors: [
      "An AMM DEX",
      "A centralized exchange",
      "An NFT marketplace"
    ]
  },
  {
    id: "medium-335",
    term: "Batch Auction",
    category: "Exchange",
    definition: "A trading mechanism where multiple orders are collected and executed together at the same price.",
    useCase: "Trading on CowSwap using batch auctions for better execution.",
    trenchExample: "Batch auction just settled, got a great price.",
    difficulty: "medium",
    distractors: [
      "Continuous limit order book",
      "AMM constant product",
      "Simple peer-to-peer"
    ]
  },
  {
    id: "medium-336",
    term: "Coincidence of Wants",
    category: "Exchange",
    definition: "When two parties have exactly opposite trading needs that can be matched directly.",
    useCase: "CowSwap using CoW to match orders without going through liquidity pools.",
    trenchExample: "Got a CoW match, zero slippage and no fees.",
    difficulty: "medium",
    distractors: [
      "A sandwich attack",
      "A flash loan",
      "An arbitrage opportunity"
    ]
  },
  {
    id: "medium-337",
    term: "Composable",
    category: "Development",
    definition: "Smart contracts designed to be easily combined and built upon by other contracts.",
    useCase: "Building new DeFi protocols by composing existing ones like Uniswap and Aave.",
    trenchExample: "This protocol is super composable, integrates with everything.",
    difficulty: "medium",
    distractors: [
      "A monolithic contract",
      "An isolated dApp",
      "A centralized service"
    ]
  },
  {
    id: "medium-338",
    term: "Money Lego",
    category: "DeFi",
    definition: "The idea that DeFi protocols can be combined like building blocks to create new financial products.",
    useCase: "Creating a leveraged yield farming position by composing multiple protocols.",
    trenchExample: "DeFi is truly money Legos, stacked 5 protocols in one strategy.",
    difficulty: "medium",
    distractors: [
      "Isolated financial products",
      "Traditional banking products",
      "Centralized apps"
    ]
  },
  {
    id: "medium-339",
    term: "Flash Mint",
    category: "DeFi",
    definition: "The ability to mint and immediately burn a large amount of tokens within one transaction.",
    useCase: "Using flash minting in advanced DeFi strategies for arbitrage.",
    trenchExample: "Used flash mint to execute a complex arb in one tx.",
    difficulty: "medium",
    distractors: [
      "A normal token mint",
      "A flash loan",
      "A token burn"
    ]
  },
  {
    id: "medium-340",
    term: "Curve Wars",
    category: "DeFi",
    definition: "The competition between protocols to control Curve Finance's gauge voting power.",
    useCase: "Protocols bribing for CRV votes to boost their own yields.",
    trenchExample: "The Curve Wars are getting intense again this epoch.",
    difficulty: "medium",
    distractors: [
      "A price war on DEXes",
      "A marketing competition",
      "A Layer 2 competition"
    ]
  },
  {
    id: "medium-341",
    term: " veCRV Wars",
    category: "DeFi",
    definition: "The battle for control over Curve's vote-escrowed CRV to direct emissions.",
    useCase: "Protocols fighting for veCRV to boost their liquidity pools.",
    trenchExample: "Deep in the veCRV wars, bribes are flying.",
    difficulty: "medium",
    distractors: [
      "A normal governance vote",
      "A token price competition",
      "A Layer 2 scaling battle"
    ]
  },
  {
    id: "medium-342",
    term: "Convex Finance",
    category: "DeFi",
    definition: "A platform that simplifies Curve voting and boosts yields for liquidity providers.",
    useCase: "Depositing Curve LP tokens into Convex to earn boosted CRV and extra rewards.",
    trenchExample: "Moved all my Curve LPs to Convex, yields are way better.",
    difficulty: "medium",
    distractors: [
      "A direct Curve competitor",
      "A lending protocol",
      "A perpetuals DEX"
    ]
  },
  {
    id: "medium-343",
    term: "Yearn Finance",
    category: "DeFi",
    definition: "An automated yield aggregator that moves funds between strategies to maximize returns.",
    useCase: "Depositing stablecoins into Yearn vaults for optimized yield.",
    trenchExample: "Yearn just moved my funds to a better strategy again.",
    difficulty: "medium",
    distractors: [
      "A manual yield farming tool",
      "A simple lending protocol",
      "A DEX aggregator"
    ]
  },
  {
    id: "medium-344",
    term: "Harvest Finance",
    category: "DeFi",
    definition: "An auto-compounding yield farming aggregator.",
    useCase: "Using Harvest to automatically compound rewards from multiple farms.",
    trenchExample: "Harvest just auto-compounded my rewards, nice.",
    difficulty: "medium",
    distractors: [
      "A manual farming tool",
      "A simple staking platform",
      "A lending protocol"
    ]
  },
  {
    id: "medium-345",
    term: "Beefy Finance",
    category: "DeFi",
    definition: "A multi-chain yield optimizer that auto-compounds rewards across different platforms.",
    useCase: "Depositing LP tokens into Beefy vaults for automatic compounding.",
    trenchExample: "Beefy is compounding my LP rewards every few hours.",
    difficulty: "medium",
    distractors: [
      "A single protocol yield farm",
      "A manual staking tool",
      "A DEX"
    ]
  },
  {
    id: "medium-346",
    term: "Pendle",
    category: "DeFi",
    definition: "A protocol that allows trading future yield as separate tokens.",
    useCase: "Buying discounted future yield on Pendle.",
    trenchExample: "Bought YT tokens on Pendle, betting on higher yields.",
    difficulty: "medium",
    distractors: [
      "A standard yield farming platform",
      "A lending protocol",
      "A perpetuals DEX"
    ]
  },
  {
    id: "medium-347",
    term: "YT Token",
    category: "DeFi",
    definition: "Yield Token on Pendle — represents the future yield of an underlying asset.",
    useCase: "Buying YT to speculate on increasing yield rates.",
    trenchExample: "Loaded up on YT, hoping yields go up.",
    difficulty: "medium",
    distractors: [
      "A principal token",
      "A governance token",
      "A stablecoin"
    ]
  },
  {
    id: "medium-348",
    term: "PT Token",
    category: "DeFi",
    definition: "Principal Token on Pendle — represents the original asset without future yield.",
    useCase: "Buying PT tokens at a discount to the underlying asset.",
    trenchExample: "PT trading below par, good entry for fixed yield.",
    difficulty: "medium",
    distractors: [
      "A yield token",
      "A governance token",
      "A wrapped asset"
    ]
  },
  {
    id: "medium-349",
    term: "Fixed Yield",
    category: "DeFi",
    definition: "A guaranteed yield rate locked in advance through structured products.",
    useCase: "Locking in fixed yield on Pendle instead of variable APY.",
    trenchExample: "Locked in 12% fixed yield for 6 months, feels safe.",
    difficulty: "medium",
    distractors: [
      "Variable floating yield",
      "Inflationary rewards",
      "Price appreciation only"
    ]
  },
  {
    id: "medium-350",
    term: "Structured Product",
    category: "DeFi",
    definition: "A packaged financial product that combines multiple DeFi strategies into one.",
    useCase: "Using structured products on Pendle or other platforms for customized risk-return.",
    trenchExample: "This structured product gives me leveraged fixed yield.",
    difficulty: "medium",
    distractors: [
      "A simple lending position",
      "Basic liquidity providing",
      "Plain staking"
    ]
  },
    {
    id: "medium-351",
    term: "Structured Product",
    category: "DeFi",
    definition: "A packaged DeFi product that combines multiple strategies to deliver customized risk and return profiles.",
    useCase: "Using Pendle structured products to get leveraged fixed yield on stETH.",
    trenchExample: "This structured product is giving me 18% fixed with limited downside.",
    difficulty: "medium",
    distractors: [
      "A simple lending position on Aave",
      "Basic liquidity providing on Uniswap",
      "Plain token staking"
    ]
  },
  {
    id: "medium-352",
    term: "Delta Neutral Strategy",
    category: "Market",
    definition: "A trading approach designed to profit with minimal exposure to the overall market direction.",
    useCase: "Running a delta neutral basis trade between spot and perpetuals.",
    trenchExample: "My delta neutral position is printing steady 15% APY with low risk.",
    difficulty: "medium",
    distractors: [
      "A directional long or short bet",
      "Simple spot holding",
      "Unhedged liquidity provision"
    ]
  },
  {
    id: "medium-353",
    term: "Cash and Carry",
    category: "Market",
    definition: "An arbitrage strategy where you buy the spot asset and sell futures/perpetuals at a premium.",
    useCase: "Executing cash and carry on BTC when perpetuals are in contango.",
    trenchExample: "Cash and carry still working well, collecting funding daily.",
    difficulty: "medium",
    distractors: [
      "A pure directional long",
      "A volatility trading strategy",
      "A spot only position"
    ]
  },
  {
    id: "medium-354",
    term: "Reverse Cash and Carry",
    category: "Market",
    definition: "An arbitrage where you short the spot asset and buy futures when futures are cheaper than spot.",
    useCase: "Running reverse cash and carry during backwardation.",
    trenchExample: "Market flipped to backwardation, switched to reverse cash and carry.",
    difficulty: "medium",
    distractors: [
      "Normal cash and carry",
      "A leveraged long",
      "A hedging strategy"
    ]
  },
  {
    id: "medium-355",
    term: "Funding Arbitrage",
    category: "Market",
    definition: "Profiting from the difference between funding rates and spot yields.",
    useCase: "Borrowing stablecoins cheaply and lending while collecting positive funding on perps.",
    trenchExample: "Funding arb is paying 25% APY right now, free money.",
    difficulty: "medium",
    distractors: [
      "Simple spot trading",
      "Basic staking",
      "Directional perpetual trading"
    ]
  },
  {
    id: "medium-356",
    term: "Basis Trade",
    category: "Market",
    definition: "A strategy that profits from the convergence between spot and futures prices.",
    useCase: "Trading the basis on perpetual contracts across multiple exchanges.",
    trenchExample: "Basis trade converged nicely, took profit.",
    difficulty: "medium",
    distractors: [
      "Pure price speculation",
      "Liquidity providing",
      "Options trading"
    ]
  },
  {
    id: "medium-357",
    term: "Volatility Trading",
    category: "Market",
    definition: "Strategies that profit from changes in volatility rather than price direction.",
    useCase: "Trading straddles or strangles before major news events.",
    trenchExample: "Vol trading paid off after that big announcement.",
    difficulty: "medium",
    distractors: [
      "Directional price betting",
      "Yield farming",
      "Spot holding"
    ]
  },
  {
    id: "medium-358",
    term: "Gamma Scalping",
    category: "Market",
    definition: "Actively trading the underlying asset to profit from gamma while holding options.",
    useCase: "Gamma scalping a long options position during high volatility.",
    trenchExample: "Gamma scalping this straddle is working well in this chop.",
    difficulty: "medium",
    distractors: [
      "Simple delta hedging",
      "Theta harvesting",
      "Vega trading"
    ]
  },
  {
    id: "medium-359",
    term: "Cross Margin",
    category: "Exchange",
    definition: "A margin system where all positions share the same collateral pool.",
    useCase: "Using cross margin on Binance to let winning trades support losing ones.",
    trenchExample: "Cross margin saved my account during that wick.",
    difficulty: "medium",
    distractors: [
      "Isolated margin",
      "Spot trading",
      "Futures without margin"
    ]
  },
  {
    id: "medium-360",
    term: "Isolated Margin",
    category: "Exchange",
    definition: "A margin system where each position has its own dedicated collateral.",
    useCase: "Using isolated margin to limit risk on a single leveraged trade.",
    trenchExample: "Switched to isolated margin so one bad trade doesn't liquidate everything.",
    difficulty: "medium",
    distractors: [
      "Cross margin",
      "No margin spot trading",
      "Perpetual without leverage"
    ]
  },
  {
    id: "medium-361",
    term: "Maintenance Margin",
    category: "Exchange",
    definition: "The minimum margin level required to keep a leveraged position open.",
    useCase: "Adding more collateral when approaching maintenance margin.",
    trenchExample: "Close to maintenance margin, added more USDT.",
    difficulty: "medium",
    distractors: [
      "Initial margin requirement",
      "Liquidation price",
      "Take profit level"
    ]
  },
  {
    id: "medium-362",
    term: "Initial Margin",
    category: "Exchange",
    definition: "The amount of collateral required to open a leveraged position.",
    useCase: "Calculating initial margin before opening a 20x position.",
    trenchExample: "Initial margin for 20x is only 5% of position size.",
    difficulty: "medium",
    distractors: [
      "Maintenance margin",
      "Liquidation threshold",
      "Funding payment"
    ]
  },
  {
    id: "medium-363",
    term: "Position Size",
    category: "Market",
    definition: "The total value or amount of an asset in a trading position.",
    useCase: "Calculating proper position size based on risk management rules.",
    trenchExample: "Risked only 1% of portfolio on this position size.",
    difficulty: "medium",
    distractors: [
      "Account balance",
      "Daily trading volume",
      "Total supply"
    ]
  },
  {
    id: "medium-364",
    term: "Risk Management",
    category: "Market",
    definition: "The process of identifying, assessing, and controlling potential trading losses.",
    useCase: "Using stop losses and proper position sizing for risk management.",
    trenchExample: "Risk management saved me again during that flash crash.",
    difficulty: "medium",
    distractors: [
      "Profit maximization only",
      "Leverage maximization",
      "FOMO trading"
    ]
  },
  {
    id: "medium-365",
    term: "Drawdown",
    category: "Market",
    definition: "The peak-to-trough decline in portfolio value during a losing period.",
    useCase: "Surviving a 35% drawdown without panic selling.",
    trenchExample: "Current drawdown is 22%, still within my risk tolerance.",
    difficulty: "medium",
    distractors: [
      "Total profit made",
      "Daily return",
      "Annualized yield"
    ]
  },
  {
    id: "medium-366",
    term: "Sharpe Ratio",
    category: "Market",
    definition: "A measure of risk-adjusted return that shows performance per unit of risk.",
    useCase: "Comparing strategies using Sharpe ratio to evaluate consistency.",
    trenchExample: "This strategy has a Sharpe of 2.1, really solid.",
    difficulty: "medium",
    distractors: [
      "Total return only",
      "Maximum drawdown",
      "Win rate"
    ]
  },
  {
    id: "medium-367",
    term: "Sortino Ratio",
    category: "Market",
    definition: "A risk-adjusted performance measure that focuses only on downside volatility.",
    useCase: "Using Sortino ratio to evaluate strategies with asymmetric returns.",
    trenchExample: "Sortino looks better than Sharpe because upside volatility is good.",
    difficulty: "medium",
    distractors: [
      "Sharpe ratio",
      "Maximum drawdown",
      "Win rate percentage"
    ]
  },
  {
    id: "medium-368",
    term: "Calmar Ratio",
    category: "Market",
    definition: "A performance metric that measures return relative to maximum drawdown.",
    useCase: "Evaluating strategies with high Calmar ratio for better risk control.",
    trenchExample: "This bot has a Calmar of 3.8, impressive risk management.",
    difficulty: "medium",
    distractors: [
      "Sharpe ratio",
      "Total return",
      "Win rate"
    ]
  },
  {
    id: "medium-369",
    term: "Backtesting",
    category: "Development",
    definition: "Testing a trading strategy on historical data to evaluate its performance.",
    useCase: "Backtesting a new strategy on TradingView or Python before live deployment.",
    trenchExample: "Backtested this strategy over 2 years, looks profitable.",
    difficulty: "medium",
    distractors: [
      "Forward testing",
      "Paper trading",
      "Live trading"
    ]
  },
  {
    id: "medium-370",
    term: "Walk Forward Optimization",
    category: "Development",
    definition: "A robust backtesting method that optimizes parameters on one period and tests on the next.",
    useCase: "Using walk forward optimization to avoid curve fitting in strategy development.",
    trenchExample: "Walk forward shows the strategy still holds up.",
    difficulty: "medium",
    distractors: [
      "Simple backtesting",
      "Monte Carlo simulation",
      "Paper trading"
    ]
  },
  {
    id: "medium-371",
    term: "Monte Carlo Simulation",
    category: "Development",
    definition: "A method that runs thousands of random scenarios to test strategy robustness.",
    useCase: "Running Monte Carlo on a trading bot to check worst-case performance.",
    trenchExample: "Monte Carlo shows 95% confidence the strategy survives drawdowns.",
    difficulty: "medium",
    distractors: [
      "Backtesting on historical data",
      "Paper trading",
      "Live forward testing"
    ]
  },
  {
    id: "medium-372",
    term: "Slippage",
    category: "DeFi",
    definition: "The difference between expected and executed price due to market movement or low liquidity.",
    useCase: "Experiencing high slippage on a large trade in a thin liquidity pool.",
    trenchExample: "Slippage ate 2.8% on that swap, too much size for the pool.",
    difficulty: "medium",
    distractors: [
      "Gas fee",
      "Trading fee",
      "Funding rate"
    ]
  },
  {
    id: "medium-373",
    term: "Price Impact",
    category: "DeFi",
    definition: "How much your trade moves the price in an AMM due to the size of the trade.",
    useCase: "Calculating price impact before executing a large swap on Uniswap.",
    trenchExample: "Price impact was 4.1%, should have split the trade.",
    difficulty: "medium",
    distractors: [
      "Gas fee",
      "Slippage tolerance",
      "Funding payment"
    ]
  },
  {
    id: "medium-374",
    term: "MEV",
    category: "Infrastructure",
    definition: "Miner/Validator Extractable Value — profit made by reordering or inserting transactions.",
    useCase: "Protecting trades from MEV using private relays.",
    trenchExample: "Lost 0.3 ETH to MEV on that large swap.",
    difficulty: "medium",
    distractors: [
      "Normal gas fees",
      "Trading fees",
      "Staking rewards"
    ]
  },
  {
    id: "medium-375",
    term: "Sandwich Attack",
    category: "Security",
    definition: "An MEV attack where a bot places trades before and after yours to profit from the price movement it causes.",
    useCase: "Getting sandwiched while making a large DEX trade.",
    trenchExample: "Got sandwiched again, paid extra 1.2% slippage.",
    difficulty: "medium",
    distractors: [
      "Front-running only",
      "Back-running only",
      "Normal slippage"
    ]
  },
  {
    id: "medium-376",
    term: "Front-running",
    category: "Security",
    definition: "Seeing a pending transaction in the mempool and placing your own trade before it.",
    useCase: "A bot front-running a large buy order to push the price up.",
    trenchExample: "Clearly got front-run, price moved right before my tx.",
    difficulty: "medium",
    distractors: [
      "Sandwich attack",
      "Back-running",
      "Normal arbitrage"
    ]
  },
  {
    id: "medium-377",
    term: "Back-running",
    category: "Security",
    definition: "Placing a transaction immediately after a known large trade to capture the resulting opportunity.",
    useCase: "A bot back-running a large swap to profit from the price change.",
    trenchExample: "Someone back-ran my big buy and took the profit.",
    difficulty: "medium",
    distractors: [
      "Front-running",
      "Sandwich attack",
      "Normal MEV arbitrage"
    ]
  },
  {
    id: "medium-378",
    term: "Toxic MEV",
    category: "Security",
    definition: "MEV activities that harm regular users such as sandwiching and front-running.",
    useCase: "Protecting trades from toxic MEV using Flashbots Protect.",
    trenchExample: "Toxic MEV is getting worse, need better protection.",
    difficulty: "medium",
    distractors: [
      "Benign MEV like arbitrage",
      "Normal gas bidding",
      "Staking rewards"
    ]
  },
  {
    id: "medium-379",
    term: "Flashbots Protect",
    category: "Infrastructure",
    definition: "A service that sends transactions privately to avoid toxic MEV.",
    useCase: "Using Flashbots Protect for large swaps to prevent sandwich attacks.",
    trenchExample: "Sent through Flashbots Protect, no sandwich this time.",
    difficulty: "medium",
    distractors: [
      "A public mempool RPC",
      "A Layer 2 sequencer",
      "A normal wallet"
    ]
  },
  {
    id: "medium-380",
    term: "Private Mempool",
    category: "Infrastructure",
    definition: "A mempool that keeps transactions hidden from the public until they are included in a block.",
    useCase: "Using private mempool services to avoid front-running.",
    trenchExample: "Used private mempool, tx went through safely.",
    difficulty: "medium",
    distractors: [
      "Public mempool",
      "Layer 2 mempool",
      "Testnet mempool"
    ]
  },
  {
    id: "medium-381",
    term: "PBS",
    category: "Infrastructure",
    definition: "Proposer-Builder Separation that separates block building from proposing to improve MEV distribution.",
    useCase: "Validators using MEV-Boost with PBS after The Merge.",
    trenchExample: "PBS is helping distribute MEV more fairly.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 solution",
      "A token standard",
      "A governance upgrade"
    ]
  },
  {
    id: "medium-382",
    term: "MEV-Boost",
    category: "Infrastructure",
    definition: "Software that allows Ethereum validators to receive higher rewards by connecting to professional block builders.",
    useCase: "Running MEV-Boost to maximize validator earnings.",
    trenchExample: "MEV-Boost increased my validator rewards by 40%.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 client",
      "A staking pool",
      "A wallet extension"
    ]
  },
  {
    id: "medium-383",
    term: "Block Builder",
    category: "Infrastructure",
    definition: "Specialized entities that construct optimal blocks by selecting high-value transactions.",
    useCase: "Using Flashbots block builders for better MEV capture.",
    trenchExample: "This block builder is dominating the last few epochs.",
    difficulty: "medium",
    distractors: [
      "A regular validator",
      "A transaction sender",
      "A sequencer"
    ]
  },
  {
    id: "medium-384",
    term: "Relay",
    category: "Infrastructure",
    definition: "A middleware service that connects proposers with block builders in PBS.",
    useCase: "Validators connecting to Flashbots relay for MEV-Boost.",
    trenchExample: "Connected to a trusted relay for better blocks.",
    difficulty: "medium",
    distractors: [
      "A cross-chain bridge",
      "A Layer 2 sequencer",
      "A price oracle"
    ]
  },
  {
    id: "medium-385",
    term: "Danksharding",
    category: "Scaling",
    definition: "Ethereum's long-term scaling roadmap that uses data sharding with blobs for massive throughput.",
    useCase: "Looking forward to danksharding for extremely cheap Layer 2 data posting.",
    trenchExample: "Danksharding will make rollups basically free to use.",
    difficulty: "medium",
    distractors: [
      "Proto-danksharding (EIP-4844)",
      "A Layer 2 rollup",
      "A sidechain solution"
    ]
  },
  {
    id: "medium-386",
    term: "Data Availability",
    category: "Scaling",
    definition: "The guarantee that transaction data is available for anyone to verify the chain state.",
    useCase: "Choosing Layer 2 solutions with strong data availability guarantees.",
    trenchExample: "This chain has weak DA, not fully secure long term.",
    difficulty: "medium",
    distractors: [
      "Transaction execution speed",
      "Gas fee level",
      "Privacy protection"
    ]
  },
  {
    id: "medium-387",
    term: "Validium",
    category: "Scaling",
    definition: "A scaling solution that uses zero-knowledge proofs but stores data off-chain.",
    useCase: "Using Validium for applications that prioritize speed over full on-chain data.",
    trenchExample: "This app uses Validium, super fast but data not fully on-chain.",
    difficulty: "medium",
    distractors: [
      "A full zk-rollup",
      "An optimistic rollup",
      "A sidechain"
    ]
  },
  {
    id: "medium-388",
    term: "Plasma",
    category: "Scaling",
    definition: "An older Layer 2 framework that uses fraud proofs and periodic checkpoints to Ethereum.",
    useCase: "Early Plasma implementations before modern rollups.",
    trenchExample: "Plasma had mass exit problems, rollups are much better.",
    difficulty: "medium",
    distractors: [
      "A modern zk-rollup",
      "An optimistic rollup",
      "A sidechain"
    ]
  },
  {
    id: "medium-389",
    term: "State Channel",
    category: "Scaling",
    definition: "A Layer 2 technique where parties transact off-chain and only settle the final state on-chain.",
    useCase: "Using state channels for high-frequency micro-transactions or games.",
    trenchExample: "State channels would be perfect for this game but adoption is low.",
    difficulty: "medium",
    distractors: [
      "A rollup solution",
      "A sidechain",
      "A plasma chain"
    ]
  },
  {
    id: "medium-390",
    term: "Lightning Network",
    category: "Scaling",
    definition: "Bitcoin's Layer 2 solution for fast and cheap off-chain payments.",
    useCase: "Sending small Bitcoin payments instantly using Lightning channels.",
    trenchExample: "Sent sats over Lightning, arrived in 2 seconds for almost zero fee.",
    difficulty: "medium",
    distractors: [
      "Ethereum Layer 2",
      "A sidechain",
      "A rollup"
    ]
  },
  {
    id: "medium-391",
    term: "Optimism Bedrock",
    category: "Layer2",
    definition: "The upgraded architecture of the OP Stack that improves security, modularity, and performance.",
    useCase: "Upgrading a rollup to Bedrock for better finality and features.",
    trenchExample: "Bedrock upgrade made withdrawals much smoother.",
    difficulty: "medium",
    distractors: [
      "A new Layer 1 blockchain",
      "A token standard",
      "A consensus upgrade"
    ]
  },
  {
    id: "medium-392",
    term: "Arbitrum Nitro",
    category: "Layer2",
    definition: "Arbitrum's upgraded tech stack that improves speed and reduces costs.",
    useCase: "Using Arbitrum Nitro for faster and cheaper transactions.",
    trenchExample: "Arbitrum Nitro feels way faster than before.",
    difficulty: "medium",
    distractors: [
      "A new consensus mechanism",
      "A token upgrade",
      "A governance change"
    ]
  },
  {
    id: "medium-393",
    term: "zkEVM",
    category: "Layer2",
    definition: "A zero-knowledge rollup that is compatible with Ethereum's execution environment.",
    useCase: "Developing contracts on zkEVM chains like zkSync or Polygon zkEVM.",
    trenchExample: "Deployed the same contract on zkEVM, works perfectly.",
    difficulty: "medium",
    distractors: [
      "An optimistic rollup",
      "A sidechain",
      "A state channel"
    ]
  },
  {
    id: "medium-394",
    term: "zkSync",
    category: "Layer2",
    definition: "A zk-rollup Layer 2 solution focused on scalability and EVM compatibility.",
    useCase: "Using zkSync for low-fee token transfers and dApp interactions.",
    trenchExample: "Moved to zkSync, fees are basically nothing.",
    difficulty: "medium",
    distractors: [
      "An optimistic rollup",
      "A sidechain",
      "A Layer 1 blockchain"
    ]
  },
  {
    id: "medium-395",
    term: "Starknet",
    category: "Layer2",
    definition: "A Layer 2 using STARK proofs and the Cairo language for high performance.",
    useCase: "Building high-throughput applications on Starknet.",
    trenchExample: "Starknet transactions are instant and super cheap.",
    difficulty: "medium",
    distractors: [
      "An EVM-compatible rollup",
      "A Cosmos SDK chain",
      "A Polkadot parachain"
    ]
  },
  {
    id: "medium-396",
    term: "Polygon zkEVM",
    category: "Layer2",
    definition: "Polygon's zero-knowledge rollup that maintains full EVM compatibility.",
    useCase: "Deploying existing Ethereum contracts directly on Polygon zkEVM.",
    trenchExample: "Polygon zkEVM works great with my existing Solidity code.",
    difficulty: "medium",
    distractors: [
      "An optimistic rollup",
      "A sidechain",
      "A non-EVM chain"
    ]
  },
  {
    id: "medium-397",
    term: "Base",
    category: "Layer2",
    definition: "Coinbase's optimistic rollup built on the OP Stack.",
    useCase: "Using Base for cheap and easy onboarding to DeFi and NFTs.",
    trenchExample: "Base fees are so low I'm degening again.",
    difficulty: "medium",
    distractors: [
      "A Layer 1 blockchain",
      "A sidechain",
      "A zk-rollup"
    ]
  },
  {
    id: "medium-398",
    term: "Arbitrum Orbit",
    category: "Layer2",
    definition: "A framework to launch custom Layer 3 chains using Arbitrum technology.",
    useCase: "Deploying an application-specific chain with Arbitrum Orbit.",
    trenchExample: "Launched our app chain using Arbitrum Orbit.",
    difficulty: "medium",
    distractors: [
      "A standard Layer 2",
      "A sidechain",
      "A new Layer 1"
    ]
  },
  {
    id: "medium-399",
    term: "OP Stack",
    category: "Layer2",
    definition: "The open-source modular framework used to build optimistic rollups like Optimism and Base.",
    useCase: "Launching a new chain using the OP Stack.",
    trenchExample: "New chain launched on OP Stack, easy deployment.",
    difficulty: "medium",
    distractors: [
      "A zk-rollup framework",
      "A Cosmos SDK",
      "A Polkadot substrate"
    ]
  },
  {
    id: "medium-400",
    term: "Modular Blockchain",
    category: "Scaling",
    definition: "A blockchain architecture that separates execution, settlement, consensus, and data availability.",
    useCase: "Building applications on modular stacks like Celestia + rollups.",
    trenchExample: "Modular blockchains are the future, specialized layers win.",
    difficulty: "medium",
    distractors: [
      "Monolithic blockchain",
      "Layer 2 only solution",
      "Sidechain architecture"
    ]
  },
    {
    id: "medium-401",
    term: "Modular Blockchain",
    category: "Scaling",
    definition: "A blockchain design that separates execution, settlement, consensus, and data availability into specialized layers.",
    useCase: "Building a high-performance app using Celestia for data availability and a rollup for execution.",
    trenchExample: "Modular stacks are winning, specialized layers beat monoliths.",
    difficulty: "medium",
    distractors: [
      "A monolithic Layer 1 blockchain",
      "A simple Layer 2 rollup",
      "A sidechain architecture"
    ]
  },
  {
    id: "medium-402",
    term: "Celestia",
    category: "Infrastructure",
    definition: "A modular blockchain focused only on data availability and consensus.",
    useCase: "Using Celestia as the data availability layer for a new rollup.",
    trenchExample: "Deployed our rollup on Celestia, data costs dropped hard.",
    difficulty: "medium",
    distractors: [
      "A general purpose Layer 1",
      "A Layer 2 execution rollup",
      "A cross-chain bridge"
    ]
  },
  {
    id: "medium-403",
    term: "EigenDA",
    category: "Infrastructure",
    definition: "EigenLayer's decentralized data availability network powered by restaked ETH.",
    useCase: "Using EigenDA for cheap and secure data availability in a new Layer 2.",
    trenchExample: "Switched our rollup to EigenDA, costs are competitive now.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 execution environment",
      "A governance token",
      "A price oracle network"
    ]
  },
  {
    id: "medium-404",
    term: "Data Availability Committee",
    category: "Infrastructure",
    definition: "A group of nodes responsible for ensuring transaction data is available in Validium-style systems.",
    useCase: "Relying on a DAC for data availability in a high-throughput Validium.",
    trenchExample: "This Validium uses a DAC, not fully decentralized but fast.",
    difficulty: "medium",
    distractors: [
      "A group of validators in PoS",
      "A block builder committee",
      "A governance council"
    ]
  },
  {
    id: "medium-405",
    term: "Sovereign Rollup",
    category: "Layer2",
    definition: "A rollup that has its own consensus and security independent from the settlement layer.",
    useCase: "Launching a sovereign rollup that doesn't rely on Ethereum for security.",
    trenchExample: "Sovereign rollups are gaining traction, full control over the chain.",
    difficulty: "medium",
    distractors: [
      "A standard Ethereum secured rollup",
      "A sidechain",
      "A Layer 1 blockchain"
    ]
  },
  {
    id: "medium-406",
    term: "Settlement Layer",
    category: "Layer2",
    definition: "The Layer 1 blockchain where rollups post data and proofs for final security.",
    useCase: "Using Ethereum as the settlement layer for multiple rollups.",
    trenchExample: "All our rollups settle to Ethereum for maximum security.",
    difficulty: "medium",
    distractors: [
      "An execution layer",
      "A data availability layer",
      "A consensus layer"
    ]
  },
  {
    id: "medium-407",
    term: "Execution Layer",
    category: "Blockchain",
    definition: "The part of the blockchain responsible for processing transactions and updating state.",
    useCase: "Running the EVM as the execution layer on Ethereum.",
    trenchExample: "Execution layer is congested again, high gas incoming.",
    difficulty: "medium",
    distractors: [
      "Consensus layer",
      "Data availability layer",
      "Settlement layer"
    ]
  },
  {
    id: "medium-408",
    term: "Consensus Layer",
    category: "Blockchain",
    definition: "The component responsible for agreeing on the order and validity of blocks.",
    useCase: "Ethereum's Beacon Chain acting as the consensus layer after The Merge.",
    trenchExample: "Consensus layer is running smoothly with all validators online.",
    difficulty: "medium",
    distractors: [
      "Execution layer",
      "Data layer",
      "Settlement layer"
    ]
  },
  {
    id: "medium-409",
    term: "Shared Sequencer",
    category: "Layer2",
    definition: "A sequencer shared across multiple rollups to improve interoperability and decentralization.",
    useCase: "Using a shared sequencer to order transactions across different chains.",
    trenchExample: "Shared sequencer makes cross-rollup composability much better.",
    difficulty: "medium",
    distractors: [
      "A single rollup sequencer",
      "A Layer 1 validator",
      "A block builder"
    ]
  },
  {
    id: "medium-410",
    term: "Based Sequencing",
    category: "Layer2",
    definition: "Using Layer 1 validators to sequence Layer 2 transactions instead of a dedicated sequencer.",
    useCase: "Implementing based sequencing to inherit L1 liveness and decentralization.",
    trenchExample: "Based sequencing removes sequencer risk completely.",
    difficulty: "medium",
    distractors: [
      "Centralized sequencing",
      "Shared sequencer",
      "Zero-knowledge sequencing"
    ]
  },
  {
    id: "medium-411",
    term: "Intent-Based Architecture",
    category: "Infrastructure",
    definition: "A system where users express desired outcomes and solvers compete to execute them optimally.",
    useCase: "Trading through intent-based protocols like CowSwap or Across.",
    trenchExample: "Intent-based trading is the future, no more bad execution.",
    difficulty: "medium",
    distractors: [
      "Direct transaction execution",
      "AMM-based trading",
      "Order book trading"
    ]
  },
  {
    id: "medium-412",
    term: "Solver Competition",
    category: "Infrastructure",
    definition: "Multiple solvers competing to find the best execution for user intents.",
    useCase: "Solvers competing on CowSwap to give users the best prices.",
    trenchExample: "Solver competition just saved me 0.8% on this trade.",
    difficulty: "medium",
    distractors: [
      "Validator competition",
      "Block builder competition",
      "Liquidity provider competition"
    ]
  },
  {
    id: "medium-413",
    term: "Cross-Domain Messaging",
    category: "Protocol",
    definition: "The ability to send arbitrary messages and data between different blockchains.",
    useCase: "Triggering actions on one chain from events on another using cross-domain messaging.",
    trenchExample: "Cross-domain message just executed, bridged my position automatically.",
    difficulty: "medium",
    distractors: [
      "Simple token bridging",
      "Layer 2 internal messaging",
      "Governance voting"
    ]
  },
  {
    id: "medium-414",
    term: "Optimistic Oracle",
    category: "Infrastructure",
    definition: "An oracle design that assumes data is correct unless disputed within a time window.",
    useCase: "Using UMA's optimistic oracle for custom data requests.",
    trenchExample: "Optimistic oracle worked perfectly, no dispute needed.",
    difficulty: "medium",
    distractors: [
      "A zero-knowledge oracle",
      "A price feed oracle",
      "A voting-based oracle"
    ]
  },
  {
    id: "medium-415",
    term: "UMA",
    category: "Protocol",
    definition: "A decentralized oracle and dispute resolution system using optimistic verification.",
    useCase: "Using UMA to create synthetic assets or request custom data.",
    trenchExample: "Created a new KPI option using UMA optimistic oracle.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 scaling solution",
      "A DEX aggregator",
      "A yield optimizer"
    ]
  },
  {
    id: "medium-416",
    term: "Synthetic Asset",
    category: "DeFi",
    definition: "A tokenized version of an asset that tracks its price without holding the actual asset.",
    useCase: "Trading synthetic BTC or stocks on Synthetix.",
    trenchExample: "Holding synthetic Apple stock on-chain, works great.",
    difficulty: "medium",
    distractors: [
      "A wrapped asset",
      "A stablecoin",
      "A governance token"
    ]
  },
  {
    id: "medium-417",
    term: "Synthetix",
    category: "DeFi",
    definition: "A protocol for creating and trading synthetic assets backed by over-collateralized SNX.",
    useCase: "Minting synthetic assets by staking SNX as collateral.",
    trenchExample: "Synthetix synths are still one of the best ways to get on-chain exposure.",
    difficulty: "medium",
    distractors: [
      "A standard DEX",
      "A lending protocol",
      "A perpetuals exchange"
    ]
  },
  {
    id: "medium-418",
    term: "Overcollateralization",
    category: "DeFi",
    definition: "Locking more collateral than the value of assets borrowed or issued.",
    useCase: "Minting sUSD on Synthetix with 400% collateralization ratio.",
    trenchExample: "System is overcollateralized at 650%, very safe.",
    difficulty: "medium",
    distractors: [
      "Undercollateralized borrowing",
      "1:1 collateral",
      "No collateral required"
    ]
  },
  {
    id: "medium-419",
    term: "Debt Pool",
    category: "DeFi",
    definition: "A shared pool of debt in Synthetix where all synth issuers share the system's debt.",
    useCase: "Understanding your share of the Synthetix debt pool when minting synths.",
    trenchExample: "Debt pool fluctuated, my sUSD position changed in value.",
    difficulty: "medium",
    distractors: [
      "A liquidity pool in an AMM",
      "A lending pool",
      "A staking reward pool"
    ]
  },
  {
    id: "medium-420",
    term: "sUSD",
    category: "Tokenomics",
    definition: "The synthetic dollar issued by Synthetix, backed by over-collateralized SNX.",
    useCase: "Using sUSD as a stable asset within the Synthetix ecosystem.",
    trenchExample: "Holding sUSD to avoid debt pool fluctuations.",
    difficulty: "medium",
    distractors: [
      "A regular stablecoin like USDC",
      "A governance token",
      "A wrapped ETH"
    ]
  },
  {
    id: "medium-421",
    term: "Kwenta",
    category: "Exchange",
    definition: "A decentralized perpetuals exchange built on top of Synthetix.",
    useCase: "Trading leveraged perpetuals on Kwenta using Synthetix synths.",
    trenchExample: "Trading perps on Kwenta, deep liquidity from Synthetix.",
    difficulty: "medium",
    distractors: [
      "A spot DEX",
      "An NFT marketplace",
      "A lending protocol"
    ]
  },
  {
    id: "medium-422",
    term: "Perpetual Futures",
    category: "Market",
    definition: "Futures contracts without expiration that use funding rates to track the spot price.",
    useCase: "Trading BTC perpetuals with leverage on GMX or Kwenta.",
    trenchExample: "My perpetual position is up 180% with positive funding.",
    difficulty: "medium",
    distractors: [
      "Spot trading",
      "Options trading",
      "NFT trading"
    ]
  },
  {
    id: "medium-423",
    term: "GMX",
    category: "DeFi",
    definition: "A decentralized perpetuals exchange with deep liquidity and low swap fees.",
    useCase: "Opening leveraged positions on GMX with real yield from fees.",
    trenchExample: "GMX is still one of the best perps DEXes, real yield to GLP holders.",
    difficulty: "medium",
    distractors: [
      "A spot AMM DEX",
      "An NFT marketplace",
      "A lending protocol"
    ]
  },
  {
    id: "medium-424",
    term: "GLP",
    category: "Tokenomics",
    definition: "GMX Liquidity Provider token that earns fees and esGMX rewards.",
    useCase: "Staking GLP to earn a share of GMX trading fees.",
    trenchExample: "Holding GLP for steady real yield from perps volume.",
    difficulty: "medium",
    distractors: [
      "A governance token",
      "A stablecoin",
      "A wrapped asset"
    ]
  },
  {
    id: "medium-425",
    term: "esGMX",
    category: "Tokenomics",
    definition: "Escrowed GMX tokens earned as rewards that can be vested or staked.",
    useCase: "Vesting esGMX over time to get full GMX tokens.",
    trenchExample: "Vesting my esGMX for the next 12 months.",
    difficulty: "medium",
    distractors: [
      "Liquid GMX tokens",
      "A stable reward token",
      "A governance token"
    ]
  },
  {
    id: "medium-426",
    term: "Hyperliquid",
    category: "Exchange",
    definition: "A high-performance decentralized perpetuals exchange built on its own L1.",
    useCase: "Trading perps with deep liquidity and sub-second execution on Hyperliquid.",
    trenchExample: "Hyperliquid order execution is actually instant, feels like CEX.",
    difficulty: "medium",
    distractors: [
      "A standard Ethereum L2 DEX",
      "A spot trading platform",
      "An NFT marketplace"
    ]
  },
  {
    id: "medium-427",
    term: "dYdX",
    category: "Exchange",
    definition: "A leading decentralized perpetuals exchange that migrated to its own Cosmos chain.",
    useCase: "Trading high-leverage perps with advanced order types on dYdX.",
    trenchExample: "dYdX v4 on Cosmos is running super smooth.",
    difficulty: "medium",
    distractors: [
      "A spot DEX",
      "An NFT platform",
      "A lending protocol"
    ]
  },
  {
    id: "medium-428",
    term: "Order Book DEX",
    category: "Exchange",
    definition: "A decentralized exchange that uses traditional limit order books instead of AMMs.",
    useCase: "Placing limit orders on dYdX or Hyperliquid.",
    trenchExample: "Finally using a real order book DEX, limit orders actually work well.",
    difficulty: "medium",
    distractors: [
      "An AMM-based DEX",
      "A centralized exchange",
      "An NFT marketplace"
    ]
  },
  {
    id: "medium-429",
    term: "Liquidity Provider Token",
    category: "DeFi",
    definition: "A token representing your share in a liquidity pool or vault.",
    useCase: "Receiving LP tokens after adding liquidity to Uniswap or GMX.",
    trenchExample: "My LP tokens are earning good fees this week.",
    difficulty: "medium",
    distractors: [
      "A governance token",
      "A stablecoin",
      "A wrapped asset"
    ]
  },
  {
    id: "medium-430",
    term: "Single Sided Liquidity",
    category: "DeFi",
    definition: "Providing liquidity using only one asset instead of a token pair.",
    useCase: "Adding single sided liquidity to new pools on platforms like Arrakis or Gamma.",
    trenchExample: "Single sided liquidity is so much more convenient.",
    difficulty: "medium",
    distractors: [
      "Traditional paired liquidity",
      "Staking single assets",
      "Lending single assets"
    ]
  },
  {
    id: "medium-431",
    term: "Concentrated Liquidity",
    category: "DeFi",
    definition: "Providing liquidity within specific price ranges instead of across the entire curve.",
    useCase: "Using Uniswap V3 concentrated liquidity to earn higher fees.",
    trenchExample: "Concentrated my liquidity around current price, fees are printing.",
    difficulty: "medium",
    distractors: [
      "Full range liquidity",
      "Single sided liquidity",
      "Staking tokens"
    ]
  },
  {
    id: "medium-432",
    term: "Uniswap V3",
    category: "DeFi",
    definition: "The version of Uniswap that introduced concentrated liquidity and multiple fee tiers.",
    useCase: "Providing concentrated liquidity in Uniswap V3 pools for better capital efficiency.",
    trenchExample: "V3 liquidity is way more capital efficient than V2.",
    difficulty: "medium",
    distractors: [
      "Uniswap V2",
      "A different DEX",
      "A perpetuals exchange"
    ]
  },
  {
    id: "medium-433",
    term: "Tick",
    category: "DeFi",
    definition: "The smallest price interval in Uniswap V3 where liquidity can be placed.",
    useCase: "Choosing the right tick spacing when providing concentrated liquidity.",
    trenchExample: "Placed liquidity across 10 ticks around current price.",
    difficulty: "medium",
    distractors: [
      "A block interval",
      "A time interval",
      "A fee tier"
    ]
  },
  {
    id: "medium-434",
    term: "Active Liquidity",
    category: "DeFi",
    definition: "Liquidity that is currently within the price range being traded.",
    useCase: "Your position only earns fees when price is within your active liquidity range.",
    trenchExample: "Price moved out of my range, active liquidity is now zero.",
    difficulty: "medium",
    distractors: [
      "Total liquidity in the pool",
      "Inactive liquidity",
      "Staked liquidity"
    ]
  },
  {
    id: "medium-435",
    term: "Range Order",
    category: "DeFi",
    definition: "A Uniswap V3 liquidity position that acts like a limit order when price moves.",
    useCase: "Placing a range order to sell ETH for USDC when price reaches a target.",
    trenchExample: "Set a range order to sell at $2800, working like a limit.",
    difficulty: "medium",
    distractors: [
      "A standard limit order",
      "A market order",
      "A stop loss"
    ]
  },
  {
    id: "medium-436",
    term: "Just-in-Time Liquidity",
    category: "DeFi",
    definition: "Adding liquidity right before a large trade and removing it immediately after.",
    useCase: "Providing JIT liquidity to capture fees from a known large swap.",
    trenchExample: "Someone just did JIT liquidity on my big swap.",
    difficulty: "medium",
    distractors: [
      "Long-term liquidity provision",
      "Concentrated liquidity",
      "Single sided liquidity"
    ]
  },
  {
    id: "medium-437",
    term: "MEV on DEX",
    category: "Security",
    definition: "Miner Extractable Value opportunities created by DEX trades and liquidity positions.",
    useCase: "Protecting large DEX trades from MEV bots.",
    trenchExample: "Lost money to MEV on that DEX swap again.",
    difficulty: "medium",
    distractors: [
      "Normal trading fees",
      "Gas costs",
      "Slippage"
    ]
  },
  {
    id: "medium-438",
    term: "LP Token",
    category: "DeFi",
    definition: "A token that represents your share of a liquidity pool.",
    useCase: "Receiving and staking LP tokens to earn additional rewards.",
    trenchExample: "My LP tokens are earning extra incentives this week.",
    difficulty: "medium",
    distractors: [
      "A governance token",
      "A stablecoin",
      "A wrapped asset"
    ]
  },
  {
    id: "medium-439",
    term: "Impermanent Loss Calculator",
    category: "DeFi",
    definition: "A tool that estimates potential losses from providing liquidity due to price divergence.",
    useCase: "Using an impermanent loss calculator before adding liquidity to a volatile pair.",
    trenchExample: "Checked IL calculator, expected loss is acceptable with fees.",
    difficulty: "medium",
    distractors: [
      "A price chart tool",
      "A gas calculator",
      "A yield estimator"
    ]
  },
  {
    id: "medium-440",
    term: "Auto-Compounder",
    category: "DeFi",
    definition: "A smart contract that automatically claims and reinvests rewards from liquidity positions.",
    useCase: "Using Beefy or Gamma to auto-compound LP rewards.",
    trenchExample: "Auto-compounder just reinvested my rewards, position growing nicely.",
    difficulty: "medium",
    distractors: [
      "A manual claim tool",
      "A simple staking contract",
      "A yield farming dashboard"
    ]
  },
  {
    id: "medium-441",
    term: "Vault",
    category: "DeFi",
    definition: "A smart contract that automatically manages capital allocation and yield strategies.",
    useCase: "Depositing assets into Yearn or Beefy vaults for optimized returns.",
    trenchExample: "Moved everything into this vault, it's outperforming manual farming.",
    difficulty: "medium",
    distractors: [
      "A simple wallet",
      "A liquidity pool",
      "A lending market"
    ]
  },
  {
    id: "medium-442",
    term: "Strategy",
    category: "DeFi",
    definition: "The specific logic a vault uses to generate yield from deposited assets.",
    useCase: "Choosing a vault with a conservative strategy during bear markets.",
    trenchExample: "This vault's strategy is performing well in current conditions.",
    difficulty: "medium",
    distractors: [
      "A trading signal",
      "A governance proposal",
      "A token allocation"
    ]
  },
  {
    id: "medium-443",
    term: "Harvest",
    category: "DeFi",
    definition: "The action of claiming accumulated rewards from a position or vault.",
    useCase: "Manually harvesting rewards before they are auto-compounded.",
    trenchExample: "Harvested my rewards and compounded them back in.",
    difficulty: "medium",
    distractors: [
      "A token burn",
      "A liquidity withdrawal",
      "A staking lock"
    ]
  },
  {
    id: "medium-444",
    term: "Compounding",
    category: "DeFi",
    definition: "Reinvesting earned rewards to generate returns on returns.",
    useCase: "Auto-compounding rewards in a Beefy vault to accelerate growth.",
    trenchExample: "Compounding is key to turning small APY into big gains over time.",
    difficulty: "medium",
    distractors: [
      "Simple reward claiming",
      "Token burning",
      "Liquidity removal"
    ]
  },
  {
    id: "medium-445",
    term: "APY vs APR",
    category: "DeFi",
    definition: "APY includes compounding while APR shows simple yearly interest without compounding.",
    useCase: "Comparing APY and APR when choosing yield opportunities.",
    trenchExample: "This pool shows 28% APY but only 25% APR due to compounding.",
    difficulty: "medium",
    distractors: [
      "Two different yield calculations",
      "Gas fee vs trading fee",
      "Spot price vs futures price"
    ]
  },
  {
    id: "medium-446",
    term: "Sustainable Yield",
    category: "DeFi",
    definition: "Yield that comes from real economic activity rather than token inflation.",
    useCase: "Preferring protocols with sustainable yield from trading fees.",
    trenchExample: "Finally found a protocol with real sustainable yield.",
    difficulty: "medium",
    distractors: [
      "Inflationary APY",
      "One-time airdrops",
      "Price speculation"
    ]
  },
  {
    id: "medium-447",
    term: "Protocol Owned Liquidity",
    category: "Tokenomics",
    definition: "Liquidity owned and controlled by the protocol itself rather than users.",
    useCase: "Olympus DAO using POL to own its own liquidity.",
    trenchExample: "POL makes the protocol much more resilient.",
    difficulty: "medium",
    distractors: [
      "User provided liquidity",
      "Locked team liquidity",
      "Burned liquidity"
    ]
  },
  {
    id: "medium-448",
    term: "Olympus DAO",
    category: "Protocol",
    definition: "A protocol that pioneered protocol owned liquidity and bonding mechanisms.",
    useCase: "Participating in Olympus bonding to acquire OHM at a discount.",
    trenchExample: "Olympus POL strategy changed how we think about token ownership.",
    difficulty: "medium",
    distractors: [
      "A standard DeFi lending protocol",
      "A DEX",
      "A yield optimizer"
    ]
  },
  {
    id: "medium-449",
    term: "Bonding",
    category: "Tokenomics",
    definition: "A mechanism where users deposit assets to receive protocol tokens at a discount with a vesting period.",
    useCase: "Bonding ETH on Olympus to get OHM at a discount.",
    trenchExample: "Bonded my ETH, waiting for the vesting to get OHM.",
    difficulty: "medium",
    distractors: [
      "Simple staking",
      "Liquidity providing",
      "Governance voting"
    ]
  },
  {
    id: "medium-450",
    term: "Treasury",
    category: "Governance",
    definition: "Funds owned and managed by a DAO or protocol for development and operations.",
    useCase: "A DAO voting on how to use its treasury for new initiatives.",
    trenchExample: "DAO treasury is healthy, good runway for the next 2 years.",
    difficulty: "medium",
    distractors: [
      "User liquidity pools",
      "Team allocation",
      "Staking rewards pool"
    ]
  },
    {
    id: "medium-451",
    term: "RWA",
    category: "Tokenomics",
    definition: "Real World Asset. Tokens that represent ownership of traditional assets like real estate, bonds, or commodities on the blockchain.",
    useCase: "Buying tokenized US Treasury bills through Ondo Finance or BlackRock's BUIDL fund.",
    trenchExample: "RWA narrative is heating up, institutions are finally bringing real yield on-chain.",
    difficulty: "medium",
    distractors: [
      "A new Layer 2 scaling solution",
      "A privacy-focused token standard",
      "A governance voting mechanism"
    ]
  },
  {
    id: "medium-452",
    term: "Ondo Finance",
    category: "Protocol",
    definition: "A leading protocol that tokenizes US Treasuries and other traditional financial products.",
    useCase: "Earning yield on tokenized US Treasuries through Ondo’s OUSG and USDY.",
    trenchExample: "Just bought more OUSG on Ondo, getting real US Treasury yield on-chain.",
    difficulty: "medium",
    distractors: [
      "A decentralized perpetuals exchange",
      "A Layer 2 rollup",
      "An NFT marketplace"
    ]
  },
  {
    id: "medium-453",
    term: "BUIDL",
    category: "Tokenomics",
    definition: "BlackRock's tokenized money market fund that brings institutional grade yield on-chain.",
    useCase: "Holding BUIDL to earn daily US Treasury yield directly in your wallet.",
    trenchExample: "BlackRock BUIDL just hit 500M TVL, institutions are coming.",
    difficulty: "medium",
    distractors: [
      "A new memecoin",
      "A governance token",
      "A Layer 2 gas token"
    ]
  },
  {
    id: "medium-454",
    term: "Centrifuge",
    category: "Protocol",
    definition: "A protocol that allows real-world businesses to tokenize invoices and other assets for DeFi borrowing.",
    useCase: "Financing real invoices through Centrifuge’s Tinlake pools.",
    trenchExample: "Centrifuge is bringing actual business cash flow on-chain.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 scaling solution",
      "A perpetuals DEX",
      "An NFT lending platform"
    ]
  },
  {
    id: "medium-455",
    term: "Liquid Restaking Token",
    category: "Tokenomics",
    definition: "A liquid token that represents restaked ETH on EigenLayer while keeping the asset usable.",
    useCase: "Holding eETH from Ether.fi or rsETH from Kelp DAO to earn restaking rewards.",
    trenchExample: "My LRT is earning points on multiple AVSs while staying liquid.",
    difficulty: "medium",
    distractors: [
      "A standard stETH",
      "A wrapped ETH",
      "A stablecoin"
    ]
  },
  {
    id: "medium-456",
    term: "EigenLayer",
    category: "Protocol",
    definition: "The leading restaking protocol that lets staked ETH be reused to secure other networks.",
    useCase: "Restaking ETH through EigenLayer to earn additional rewards from Actively Validated Services.",
    trenchExample: "Restaked on EigenLayer, now securing multiple AVSs at once.",
    difficulty: "medium",
    distractors: [
      "A new Layer 2 rollup",
      "A DEX aggregator",
      "A stablecoin issuer"
    ]
  },
  {
    id: "medium-457",
    term: "Ether.fi",
    category: "Protocol",
    definition: "A decentralized liquid staking protocol that issues eETH and allows users to control their keys.",
    useCase: "Staking ETH on Ether.fi to get eETH while retaining validator control.",
    trenchExample: "Switched my staking to Ether.fi for better restaking options.",
    difficulty: "medium",
    distractors: [
      "A centralized staking service",
      "A perpetuals exchange",
      "An NFT platform"
    ]
  },
  {
    id: "medium-458",
    term: "Kelp DAO",
    category: "Protocol",
    definition: "A liquid restaking protocol on EigenLayer that issues rsETH.",
    useCase: "Restaking ETH through Kelp DAO to earn rsETH and EigenLayer points.",
    trenchExample: "Accumulating rsETH on Kelp for maximum EigenLayer exposure.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 chain",
      "A DEX",
      "A governance DAO only"
    ]
  },
  {
    id: "medium-459",
    term: "Renzo",
    category: "Protocol",
    definition: "A liquid restaking protocol that simplifies the EigenLayer experience with ezETH.",
    useCase: "Using Renzo to restake ETH and earn EigenLayer + Renzo points.",
    trenchExample: "Renzo ezETH is my main restaking position right now.",
    difficulty: "medium",
    distractors: [
      "A yield farming aggregator",
      "A perpetuals DEX",
      "A stablecoin protocol"
    ]
  },
  {
    id: "medium-460",
    term: "Puffer Finance",
    category: "Protocol",
    definition: "A liquid restaking protocol focused on native restaking and decentralized validators.",
    useCase: "Restaking ETH through Puffer to support smaller validators while earning yield.",
    trenchExample: "Puffer is great for supporting decentralized validators.",
    difficulty: "medium",
    distractors: [
      "A centralized staking pool",
      "A Layer 2 rollup",
      "An NFT project"
    ]
  },
  {
    id: "medium-461",
    term: "Point Farming",
    category: "Tokenomics",
    definition: "Accumulating project points in hopes of a future airdrop or reward distribution.",
    useCase: "Farming EigenLayer, Kelp, and Renzo points across multiple restaking protocols.",
    trenchExample: "Been point farming on 6 different LRTs, hoping for big airdrops.",
    difficulty: "medium",
    distractors: [
      "Staking for immediate yield",
      "Liquidity providing",
      "Governance voting"
    ]
  },
  {
    id: "medium-462",
    term: "Airdrop Farming",
    category: "Tokenomics",
    definition: "Strategically using protocols to maximize chances of receiving future token airdrops.",
    useCase: "Interacting with new Layer 2s and DeFi protocols to qualify for their airdrops.",
    trenchExample: "Airdrop farming season is back with all these new L2s.",
    difficulty: "medium",
    distractors: [
      "Yield farming for APY",
      "Liquidity mining",
      "Governance participation"
    ]
  },
  {
    id: "medium-463",
    term: "Sybil Resistance",
    category: "Security",
    definition: "Mechanisms that prevent users from creating multiple accounts to game reward systems.",
    useCase: "Projects implementing Sybil resistance for fairer airdrop distribution.",
    trenchExample: "This airdrop has strong Sybil resistance, fewer fake accounts.",
    difficulty: "medium",
    distractors: [
      "A price manipulation technique",
      "A flash loan attack",
      "A reentrancy exploit"
    ]
  },
  {
    id: "medium-464",
    term: "Proof of Personhood",
    category: "Protocol",
    definition: "Systems that verify unique human users without revealing personal identity.",
    useCase: "Using Worldcoin or Proof of Humanity for fair distribution of rewards.",
    trenchExample: "Proof of Personhood is key to stopping Sybil attacks.",
    difficulty: "medium",
    distractors: [
      "Proof of Stake",
      "Proof of Work",
      "Zero-knowledge proof"
    ]
  },
  {
    id: "medium-465",
    term: "Worldcoin",
    category: "Protocol",
    definition: "A project that uses iris scanning to create verified unique human identities.",
    useCase: "Getting World ID verified for proof of personhood in Web3 applications.",
    trenchExample: "Got my Worldcoin orb scan, now have verified human status.",
    difficulty: "medium",
    distractors: [
      "A new Layer 2 blockchain",
      "A DeFi lending protocol",
      "An NFT collection"
    ]
  },
  {
    id: "medium-466",
    term: "Gitcoin Passport",
    category: "Infrastructure",
    definition: "A decentralized identity aggregator that collects stamps from various platforms to prove humanity.",
    useCase: "Using Gitcoin Passport to qualify for fair airdrops and grants.",
    trenchExample: "Boosted my Gitcoin Passport score to 25 for better airdrop chances.",
    difficulty: "medium",
    distractors: [
      "A trading passport",
      "A travel document",
      "A wallet security tool"
    ]
  },
  {
    id: "medium-467",
    term: "BrightID",
    category: "Infrastructure",
    definition: "A social identity network that verifies unique humans through connection graphs.",
    useCase: "Getting verified on BrightID to participate in fair distribution systems.",
    trenchExample: "BrightID verification finally approved after the connection party.",
    difficulty: "medium",
    distractors: [
      "A new DEX",
      "A Layer 2 chain",
      "A governance tool"
    ]
  },
  {
    id: "medium-468",
    term: "Sismo",
    category: "Infrastructure",
    definition: "A privacy-preserving identity protocol that uses zero-knowledge proofs.",
    useCase: "Proving membership in groups without revealing identity using Sismo.",
    trenchExample: "Used Sismo to prove I was an early user without doxxing myself.",
    difficulty: "medium",
    distractors: [
      "A yield farming platform",
      "A perpetuals DEX",
      "A Layer 2 solution"
    ]
  },
  {
    id: "medium-469",
    term: "Ethereum Attestation Service",
    category: "Infrastructure",
    definition: "A decentralized protocol for creating and verifying attestations on Ethereum.",
    useCase: "Issuing EAS attestations for credentials, memberships, or reputation.",
    trenchExample: "Just created an EAS attestation for my contribution.",
    difficulty: "medium",
    distractors: [
      "A new token standard",
      "A Layer 2 chain",
      "A price oracle"
    ]
  },
  {
    id: "medium-470",
    term: "Verifiable Credential",
    category: "Infrastructure",
    definition: "A tamper-proof digital credential that can be cryptographically verified.",
    useCase: "Holding verifiable credentials for education, work history, or community membership.",
    trenchExample: "My degree is now a verifiable credential on-chain.",
    difficulty: "medium",
    distractors: [
      "A governance token",
      "An NFT",
      "A stablecoin"
    ]
  },
  {
    id: "medium-471",
    term: "Decentralized Identity",
    category: "Infrastructure",
    definition: "User-controlled digital identity systems that don't rely on centralized authorities.",
    useCase: "Managing your identity across multiple dApps using DID standards.",
    trenchExample: "True decentralized identity is finally becoming usable.",
    difficulty: "medium",
    distractors: [
      "Centralized KYC",
      "A wallet address",
      "A governance token"
    ]
  },
  {
    id: "medium-472",
    term: "Privacy Pool",
    category: "Security",
    definition: "A zero-knowledge based system for breaking the on-chain link between deposit and withdrawal.",
    useCase: "Using Privacy Pools to maintain privacy while interacting with DeFi.",
    trenchExample: "Moved funds through Privacy Pool to break the tx link.",
    difficulty: "medium",
    distractors: [
      "A liquidity pool",
      "A yield farming pool",
      "A staking pool"
    ]
  },
  {
    id: "medium-473",
    term: "Tornado Cash",
    category: "Security",
    definition: "A decentralized protocol that allowed private transactions by breaking the link between sender and receiver.",
    useCase: "Using Tornado Cash for private ETH transfers before it was sanctioned.",
    trenchExample: "Tornado Cash was the OG privacy tool before the sanctions.",
    difficulty: "medium",
    distractors: [
      "A mixing service",
      "A cross-chain bridge",
      "A DEX aggregator"
    ]
  },
  {
    id: "medium-474",
    term: "Aztec",
    category: "Layer2",
    definition: "A privacy-focused Layer 2 on Ethereum using zero-knowledge proofs.",
    useCase: "Making private transactions and DeFi interactions on Aztec.",
    trenchExample: "Aztec privacy is actually usable now for shielded DeFi.",
    difficulty: "medium",
    distractors: [
      "An optimistic rollup",
      "A general purpose L2",
      "A sidechain"
    ]
  },
  {
    id: "medium-475",
    term: "Railgun",
    category: "Security",
    definition: "A privacy protocol that enables private balances and transactions on Ethereum.",
    useCase: "Shielding assets in Railgun for private DeFi participation.",
    trenchExample: "Shielded my tokens in Railgun before doing large trades.",
    difficulty: "medium",
    distractors: [
      "A cross-chain bridge",
      "A yield optimizer",
      "A perpetuals DEX"
    ]
  },
  {
    id: "medium-476",
    term: "Zcash",
    category: "Blockchain",
    definition: "A privacy-focused cryptocurrency that uses zero-knowledge proofs for shielded transactions.",
    useCase: "Sending fully private transactions using Zcash shielded addresses.",
    trenchExample: "Still one of the best privacy coins with strong ZK tech.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 scaling solution",
      "A governance token",
      "A stablecoin"
    ]
  },
  {
    id: "medium-477",
    term: "Monero",
    category: "Blockchain",
    definition: "A privacy coin that uses ring signatures and stealth addresses for default private transactions.",
    useCase: "Sending truly private payments using Monero.",
    trenchExample: "Monero is still king for actual financial privacy.",
    difficulty: "medium",
    distractors: [
      "An Ethereum Layer 2",
      "A governance DAO",
      "A DeFi protocol"
    ]
  },
  {
    id: "medium-478",
    term: "Confidential Transaction",
    category: "Cryptography",
    definition: "A type of transaction that hides the amount being transferred while keeping the sender and receiver visible.",
    useCase: "Using confidential transactions in privacy-focused protocols.",
    trenchExample: "Confidential transactions hide the amount but not the addresses.",
    difficulty: "medium",
    distractors: [
      "A fully private transaction",
      "A public transaction",
      "A cross-chain transfer"
    ]
  },
  {
    id: "medium-479",
    term: "Zero-Knowledge Mixer",
    category: "Security",
    definition: "A privacy tool that breaks the link between deposit and withdrawal using zero-knowledge proofs.",
    useCase: "Using a ZK mixer to anonymize funds before DeFi interactions.",
    trenchExample: "Sent funds through a ZK mixer for better privacy.",
    difficulty: "medium",
    distractors: [
      "A liquidity pool",
      "A cross-chain bridge",
      "A yield farm"
    ]
  },
  {
    id: "medium-480",
    term: "Dark Pool",
    category: "Exchange",
    definition: "A private trading venue where large orders are executed without revealing them to the public market.",
    useCase: "Institutions trading large volumes in dark pools to avoid market impact.",
    trenchExample: "Whale just executed in a dark pool, no slippage on-chain.",
    difficulty: "medium",
    distractors: [
      "A public order book",
      "An AMM pool",
      "A governance vote"
    ]
  },
  {
    id: "medium-481",
    term: "SUAVE",
    category: "Infrastructure",
    definition: "Flashbots' decentralized network for solving MEV and intent-based transactions.",
    useCase: "Using SUAVE for better MEV protection and cross-chain execution.",
    trenchExample: "SUAVE is going to change how MEV and intents work.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 rollup",
      "A new token standard",
      "A governance platform"
    ]
  },
  {
    id: "medium-482",
    term: "MEV Auction",
    category: "Infrastructure",
    definition: "A system where users can auction their transaction order flow to searchers and builders.",
    useCase: "Participating in MEV auctions through Flashbots or SUAVE.",
    trenchExample: "My tx got a good MEV refund through the auction.",
    difficulty: "medium",
    distractors: [
      "A gas auction",
      "A token auction",
      "A governance proposal"
    ]
  },
  {
    id: "medium-483",
    term: "Intent Solver",
    category: "Infrastructure",
    definition: "Specialized entities that compete to fulfill user intents in the best possible way.",
    useCase: "Solvers competing to execute my trading intent optimally.",
    trenchExample: "The solver gave me the best execution price.",
    difficulty: "medium",
    distractors: [
      "A validator",
      "A block builder",
      "A sequencer"
    ]
  },
  {
    id: "medium-484",
    term: "Cross-Chain Intent",
    category: "Protocol",
    definition: "A user desire that can be fulfilled across multiple blockchains by solvers.",
    useCase: "Expressing a cross-chain swap intent that solvers execute optimally.",
    trenchExample: "Cross-chain intent just bridged and swapped in one go.",
    difficulty: "medium",
    distractors: [
      "A simple token bridge",
      "A Layer 2 transaction",
      "A governance vote"
    ]
  },
  {
    id: "medium-485",
    term: "Account Abstraction",
    category: "Development",
    definition: "Making every account a smart contract with custom logic for validation and execution.",
    useCase: "Creating wallets with social recovery and gas sponsorship using ERC-4337.",
    trenchExample: "Account abstraction finally makes Web3 feel like Web2.",
    difficulty: "medium",
    distractors: [
      "A new token standard",
      "A Layer 2 scaling solution",
      "A consensus upgrade"
    ]
  },
  {
    id: "medium-486",
    term: "UserOperation",
    category: "Development",
    definition: "The standardized transaction format used in ERC-4337 account abstraction.",
    useCase: "Sending batched actions through UserOperations via a bundler.",
    trenchExample: "My UserOp included multiple actions and paid gas with USDC.",
    difficulty: "medium",
    distractors: [
      "A normal Ethereum transaction",
      "A Layer 2 transaction",
      "A governance proposal"
    ]
  },
  {
    id: "medium-487",
    term: "Bundler",
    category: "Infrastructure",
    definition: "A service that collects and submits UserOperations to the blockchain.",
    useCase: "Using a bundler to execute complex account abstraction transactions.",
    trenchExample: "Bundler included my UserOp in the next block.",
    difficulty: "medium",
    distractors: [
      "A sequencer",
      "A block builder",
      "A validator"
    ]
  },
  {
    id: "medium-488",
    term: "Paymaster",
    category: "Infrastructure",
    definition: "A smart contract that can pay gas fees on behalf of users in account abstraction.",
    useCase: "A dApp sponsoring gas through a paymaster so users don't need ETH.",
    trenchExample: "This dApp has a paymaster, I transacted without any ETH.",
    difficulty: "medium",
    distractors: [
      "A liquidity provider",
      "A block builder",
      "A validator"
    ]
  },
  {
    id: "medium-489",
    term: "Session Key",
    category: "Development",
    definition: "A temporary key that allows limited actions without exposing the main private key.",
    useCase: "Using session keys for gaming or frequent dApp interactions.",
    trenchExample: "Session key makes gaming feel seamless without signing every action.",
    difficulty: "medium",
    distractors: [
      "A full private key",
      "A seed phrase",
      "A governance vote"
    ]
  },
  {
    id: "medium-490",
    term: "Social Recovery",
    category: "Security",
    definition: "Wallet recovery using trusted friends or guardians instead of a seed phrase.",
    useCase: "Setting up social recovery on a smart wallet for easier and safer backup.",
    trenchExample: "Social recovery is way better than memorizing a seed phrase.",
    difficulty: "medium",
    distractors: [
      "Traditional seed phrase recovery",
      "Hardware wallet backup",
      "Exchange account recovery"
    ]
  },
  {
    id: "medium-491",
    term: "MPC Wallet",
    category: "Security",
    definition: "Multi-Party Computation wallet that splits the private key across multiple parties or devices.",
    useCase: "Using an MPC wallet for institutional or high-security fund management.",
    trenchExample: "MPC wallet feels much safer, no single point of failure.",
    difficulty: "medium",
    distractors: [
      "A single private key wallet",
      "A paper wallet",
      "A browser extension wallet"
    ]
  },
  {
    id: "medium-492",
    term: "Passkey",
    category: "Infrastructure",
    definition: "A modern authentication standard using biometrics or device security instead of passwords.",
    useCase: "Logging into Web3 apps with Passkeys for passwordless experience.",
    trenchExample: "Passkeys make Web3 login actually user-friendly.",
    difficulty: "medium",
    distractors: [
      "A seed phrase",
      "A private key",
      "A 2FA code"
    ]
  },
  {
    id: "medium-493",
    term: "WalletConnect",
    category: "Infrastructure",
    definition: "An open protocol for connecting mobile wallets to desktop dApps.",
    useCase: "Connecting your mobile wallet to a dApp using WalletConnect.",
    trenchExample: "WalletConnect v2 is so much more stable now.",
    difficulty: "medium",
    distractors: [
      "A new Layer 2 chain",
      "A token standard",
      "A governance tool"
    ]
  },
  {
    id: "medium-494",
    term: "Web3Auth",
    category: "Infrastructure",
    definition: "A wallet infrastructure that allows social login and key management for Web3 apps.",
    useCase: "Logging into dApps with Google or Apple using Web3Auth.",
    trenchExample: "Web3Auth made onboarding normies actually possible.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 chain",
      "A DEX aggregator",
      "A security scanner"
    ]
  },
  {
    id: "medium-495",
    term: "Dynamic NFT",
    category: "NFT",
    definition: "An NFT whose metadata or visual properties can change based on external conditions or time.",
    useCase: "Owning a character NFT that evolves based on gameplay achievements.",
    trenchExample: "My dynamic NFT just leveled up and looks way better now.",
    difficulty: "medium",
    distractors: [
      "A static PFP NFT",
      "A fungible token",
      "A governance token"
    ]
  },
  {
    id: "medium-496",
    term: "On-Chain NFT",
    category: "NFT",
    definition: "An NFT where both the image and metadata are stored directly on the blockchain.",
    useCase: "Collecting fully on-chain generative art like Art Blocks or CryptoPunks.",
    trenchExample: "This collection is fully on-chain, truly decentralized.",
    difficulty: "medium",
    distractors: [
      "An off-chain metadata NFT",
      "A regular ERC-20 token",
      "A wrapped asset"
    ]
  },
  {
    id: "medium-497",
    term: "Composable NFT",
    category: "NFT",
    definition: "NFTs designed to be combined or equipped with other NFTs.",
    useCase: "Equipping different trait NFTs onto a base character NFT.",
    trenchExample: "Composed my character with rare trait NFTs, looks unique.",
    difficulty: "medium",
    distractors: [
      "A static single NFT",
      "A fungible token",
      "A governance token"
    ]
  },
  {
    id: "medium-498",
    term: "Fractional NFT",
    category: "NFT",
    definition: "Splitting ownership of a single NFT into multiple tradable fractions.",
    useCase: "Owning a fraction of a rare PFP or artwork through fractionalization.",
    trenchExample: "Bought a 5% fraction of this expensive CryptoPunk.",
    difficulty: "medium",
    distractors: [
      "A full NFT ownership",
      "A fungible token",
      "A governance share"
    ]
  },
  {
    id: "medium-499",
    term: "NFT Lending",
    category: "DeFi",
    definition: "Borrowing against your NFT as collateral or lending NFTs to earn yield.",
    useCase: "Borrowing ETH against a blue-chip NFT on platforms like BendDAO or JPEG'd.",
    trenchExample: "Borrowed against my BAYC without selling it.",
    difficulty: "medium",
    distractors: [
      "NFT staking for rewards",
      "NFT trading",
      "Regular token lending"
    ]
  },
  {
    id: "medium-500",
    term: "SUAVE",
    category: "Infrastructure",
    definition: "Flashbots' decentralized network designed to handle MEV, intents, and cross-domain execution.",
    useCase: "Using SUAVE for private and optimal transaction execution across chains.",
    trenchExample: "SUAVE is going to be massive for the intent-based future.",
    difficulty: "medium",
    distractors: [
      "A Layer 2 rollup",
      "A new token standard",
      "A governance platform"
    ]
  }
];