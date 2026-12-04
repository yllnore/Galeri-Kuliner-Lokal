/* =====================================================================
 * 1. WEB3 & SMART CONTRACT CONFIGURATION
 * ===================================================================== */

// Default Smart Contract Address (Hardhat default deployment or Sepolia placeholder)
// You can replace this value directly or customize it in the app's settings panel.
export const DEFAULT_CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

// Smart Contract ABI matching GaleriKuliner.sol
export const CONTRACT_ABI = [
  "function mintDish(address to, string workId, string uri) external returns (uint256)",
  "function isWorkRegistered(string workId) external view returns (bool)",
  "function getWorkIdByTokenId(uint256 tokenId) external view returns (string)",
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function tokenURI(uint256 tokenId) view returns (string)",
  "function ownerOf(uint256 tokenId) view returns (address)",
  "function hasRole(bytes32 role, address account) view returns (bool)",
  "function CURATOR_ROLE() view returns (bytes32)",
  "event DishMinted(uint256 indexed tokenId, string workId, address indexed creator, address indexed curator, string tokenURI)"
];

// Supported Networks Configuration (Sepolia & Localhost)
export const SUPPORTED_NETWORKS = {
  11155111: {
    chainIdHex: "0xaa36a7",
    name: "Sepolia Testnet",
    currency: "SepoliaETH",
    rpcUrl: "https://rpc.sepolia.org",
    explorerUrl: "https://sepolia.etherscan.io",
  },
  31337: {
    chainIdHex: "0x7a69",
    name: "Hardhat Localhost",
    currency: "ETH",
    rpcUrl: "http://127.0.0.1:8545",
    explorerUrl: "",
  },
  1337: {
    chainIdHex: "0x539",
    name: "Localhost 8545",
    currency: "ETH",
    rpcUrl: "http://127.0.0.1:8545",
    explorerUrl: "",
  },
};

/* =====================================================================
 * 2. MOCK IPFS UPLOAD SERVICE
 * ===================================================================== */

/**
 * Simulates uploading metadata and asset to IPFS, generating a realistic CIDv0.
 * @param {Object} metadata The culinary dish metadata object
 * @returns {Promise<{ cid: string, uri: string, gatewayUrl: string, metadata: Object }>}
 */
export const mockUploadToIPFS = async (metadata) => {
  // Simulate 1.2s decentralized network upload latency
  await new Promise((resolve) => setTimeout(resolve, 1200));

  // Generate a realistic 46-character IPFS CID (Base58 starting with Qm)
  const base58Chars = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
  let hashSegment = "";
  for (let i = 0; i < 44; i++) {
    hashSegment += base58Chars.charAt(Math.floor(Math.random() * base58Chars.length));
  }
  const cid = `Qm${hashSegment}`;
  const uri = `ipfs://${cid}/metadata.json`;
  const gatewayUrl = `https://ipfs.io/ipfs/${cid}/metadata.json`;

  return {
    cid,
    uri,
    gatewayUrl,
    metadata: {
      ...metadata,
      createdAt: new Date().toISOString(),
      standard: "ERC-721 Metadata JSON Schema",
    },
  };
};
