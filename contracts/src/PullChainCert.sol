// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

// ─────────────────────────────────────────────────────────
// PullChainCert — Soulbound ERC-721 Certificate
// Chain:    Base Mainnet (chainId: 8453)
// Compiler: 0.8.24 | EVM: cancun
//
// ZERO external imports — everything inlined.
// No OZ dependency = no OZ warnings. Ever.
// One cert per difficulty per wallet. Non-transferable.
// ─────────────────────────────────────────────────────────

contract PullChainCert {

    // ── TYPES ─────────────────────────────────────────────
    enum Difficulty { Easy, Medium, Hard }

    struct Certificate {
        address    holder;
        Difficulty difficulty;
        uint256    score;
        uint256    issuedAt;
    }

    // ── STATE ─────────────────────────────────────────────
    address  public owner;
    uint256  private _nextTokenId;
    string   private _metadataURI;

    mapping(uint256 => address)    private _owners;
    mapping(address => uint256)    private _balances;
    mapping(uint256 => Certificate) public certificates;
    mapping(address => mapping(Difficulty => bool))    public hasCertificate;
    mapping(address => mapping(Difficulty => uint256)) public tokenIdOf;

    // ── EVENTS ────────────────────────────────────────────
    event Transfer(address indexed from, address indexed to, uint256 indexed tokenId);
    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);
    event CertificateMinted(
        address    indexed holder,
        uint256    indexed tokenId,
        Difficulty         difficulty,
        uint256            score,
        uint256            issuedAt
    );

    // ── ERRORS ────────────────────────────────────────────
    error NotOwner();
    error Soulbound();
    error AlreadyMinted();
    error InvalidDifficulty();
    error TokenNotFound();
    error ZeroAddress();

    // ── MODIFIERS ─────────────────────────────────────────
    modifier onlyOwner() {
        if (msg.sender != owner) revert NotOwner();
        _;
    }

    // ── CONSTRUCTOR ───────────────────────────────────────
    constructor(address initialOwner, string memory uri) {
        if (initialOwner == address(0)) revert ZeroAddress();
        owner         = initialOwner;
        _metadataURI  = uri;
        _nextTokenId  = 1;
        emit OwnershipTransferred(address(0), initialOwner);
    }

    // ─────────────────────────────────────────────────────
    // ERC-721 READ INTERFACE
    // ─────────────────────────────────────────────────────

    function name() public pure returns (string memory) {
        return "PullChain Certificate";
    }

    function symbol() public pure returns (string memory) {
        return "PULLCERT";
    }

    function balanceOf(address wallet) public view returns (uint256) {
        if (wallet == address(0)) revert ZeroAddress();
        return _balances[wallet];
    }

    function ownerOf(uint256 tokenId) public view returns (address) {
        address tokenOwner = _owners[tokenId];
        if (tokenOwner == address(0)) revert TokenNotFound();
        return tokenOwner;
    }

    function tokenURI(uint256 tokenId) public view returns (string memory) {
        if (_owners[tokenId] == address(0)) revert TokenNotFound();
        return string(abi.encodePacked(_metadataURI, _toString(tokenId), ".json"));
    }

    function supportsInterface(bytes4 interfaceId) public pure returns (bool) {
        return
            interfaceId == 0x80ac58cd || // ERC721
            interfaceId == 0x5b5e139f || // ERC721Metadata
            interfaceId == 0x01ffc9a7;   // ERC165
    }

    // ─────────────────────────────────────────────────────
    // SOULBOUND — ALL TRANSFERS BLOCKED
    // ─────────────────────────────────────────────────────

    function transferFrom(address, address, uint256) public pure {
        revert Soulbound();
    }

    function safeTransferFrom(address, address, uint256) public pure {
        revert Soulbound();
    }

    function safeTransferFrom(address, address, uint256, bytes calldata) public pure {
        revert Soulbound();
    }

    function approve(address, uint256) public pure {
        revert Soulbound();
    }

    function setApprovalForAll(address, bool) public pure {
        revert Soulbound();
    }

    function getApproved(uint256) public pure returns (address) {
        return address(0);
    }

    function isApprovedForAll(address, address) public pure returns (bool) {
        return false;
    }

    // ─────────────────────────────────────────────────────
    // MINT
    // ─────────────────────────────────────────────────────

    /// @notice Mint your soulbound certificate after completing a tier.
    /// @param difficultyLevel  0 = Easy · 1 = Medium · 2 = Hard
    /// @param score            Final score from your game session
    function mint(uint8 difficultyLevel, uint256 score) external {
        if (difficultyLevel > 2) revert InvalidDifficulty();

        Difficulty diff = Difficulty(difficultyLevel);

        if (hasCertificate[msg.sender][diff]) revert AlreadyMinted();

        uint256 tokenId = _nextTokenId++;

        _owners[tokenId]      = msg.sender;
        _balances[msg.sender] += 1;

        hasCertificate[msg.sender][diff] = true;
        tokenIdOf[msg.sender][diff]      = tokenId;

        certificates[tokenId] = Certificate({
            holder:     msg.sender,
            difficulty: diff,
            score:      score,
            issuedAt:   block.timestamp
        });

        emit Transfer(address(0), msg.sender, tokenId);
        emit CertificateMinted(msg.sender, tokenId, diff, score, block.timestamp);
    }

    // ─────────────────────────────────────────────────────
    // ADMIN
    // ─────────────────────────────────────────────────────

    /// @notice Update metadata base URI — owner only.
    function setMetadataURI(string calldata newURI) external onlyOwner {
        _metadataURI = newURI;
    }

    /// @notice Read current metadata base URI.
    function getMetadataURI() external view returns (string memory) {
        return _metadataURI;
    }

    /// @notice Transfer contract ownership.
    function transferOwnership(address newOwner) external onlyOwner {
        if (newOwner == address(0)) revert ZeroAddress();
        emit OwnershipTransferred(owner, newOwner);
        owner = newOwner;
    }

    // ─────────────────────────────────────────────────────
    // READ HELPERS
    // ─────────────────────────────────────────────────────

    /// @notice Get certificate data for a wallet + difficulty.
    function getCertificate(address holder, uint8 difficultyLevel)
        external
        view
        returns (Certificate memory)
    {
        Difficulty diff = Difficulty(difficultyLevel);
        uint256 tokenId = tokenIdOf[holder][diff];
        return certificates[tokenId];
    }

    /// @notice Total certificates minted across all tiers.
    function totalMinted() external view returns (uint256) {
        return _nextTokenId - 1;
    }

    // ─────────────────────────────────────────────────────
    // INTERNAL UTILS
    // ─────────────────────────────────────────────────────

    /// @dev uint256 to string — inlined to avoid Strings import.
    function _toString(uint256 value) internal pure returns (string memory) {
        if (value == 0) return "0";
        uint256 temp = value;
        uint256 digits;
        while (temp != 0) {
            digits++;
            temp /= 10;
        }
        bytes memory buffer = new bytes(digits);
        while (value != 0) {
            digits -= 1;
            buffer[digits] = bytes1(uint8(48 + uint256(value % 10)));
            value /= 10;
        }
        return string(buffer);
    }
}
