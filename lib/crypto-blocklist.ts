export interface BlocklistEntry {
  domain: string;
  chain: string;
  reason: string;
}

export const PHISHING_DOMAINS: BlocklistEntry[] = [
  // Arbitrum
  { domain: "arbitrum-bridge.xyz", chain: "Arbitrum", reason: "Fake Arbitrum bridge" },
  { domain: "arb-bridge.io", chain: "Arbitrum", reason: "Fake Arbitrum bridge" },
  { domain: "arbitrum-airdrop.com", chain: "Arbitrum", reason: "Fake Arbitrum airdrop" },
  { domain: "claimarbitrum.com", chain: "Arbitrum", reason: "Fake Arbitrum claim" },
  { domain: "arbitrum-one.xyz", chain: "Arbitrum", reason: "Impersonates Arbitrum One" },
  { domain: "arbitrumone-bridge.com", chain: "Arbitrum", reason: "Fake Arbitrum bridge" },
  { domain: "arbitrum-claim.com", chain: "Arbitrum", reason: "Fake Arbitrum claim" },
  { domain: "arb1trum.io", chain: "Arbitrum", reason: "Typosquatting Arbitrum" },

  // Ethereum
  { domain: "etheereum.org", chain: "Ethereum", reason: "Typosquatting Ethereum" },
  { domain: "ethereum-airdrop.com", chain: "Ethereum", reason: "Fake Ethereum airdrop" },
  { domain: "eth-merge.io", chain: "Ethereum", reason: "Fake Ethereum merge site" },
  { domain: "ethereum-foundation.xyz", chain: "Ethereum", reason: "Impersonates Ethereum Foundation" },
  { domain: "ethclaim.net", chain: "Ethereum", reason: "Fake ETH claim" },

  // MetaMask
  { domain: "metamask-airdrop.com", chain: "MetaMask", reason: "Fake MetaMask airdrop" },
  { domain: "metamasks.io", chain: "MetaMask", reason: "Typosquatting MetaMask" },
  { domain: "meta-mask.io", chain: "MetaMask", reason: "Typosquatting MetaMask" },
  { domain: "metamask-login.com", chain: "MetaMask", reason: "Fake MetaMask login" },
  { domain: "metamask-verify.com", chain: "MetaMask", reason: "Fake MetaMask verification" },
  { domain: "metamask-update.com", chain: "MetaMask", reason: "Fake MetaMask update" },
  { domain: "metamasksupport.com", chain: "MetaMask", reason: "Fake MetaMask support" },

  // Uniswap
  { domain: "uniswap-airdrop.com", chain: "Uniswap", reason: "Fake Uniswap airdrop" },
  { domain: "uni-swap.io", chain: "Uniswap", reason: "Typosquatting Uniswap" },
  { domain: "uniswapv4.com", chain: "Uniswap", reason: "Fake Uniswap v4" },
  { domain: "uniswap-claim.com", chain: "Uniswap", reason: "Fake Uniswap claim" },

  // Coinbase
  { domain: "coinbase-wallet.net", chain: "Coinbase", reason: "Fake Coinbase wallet" },
  { domain: "coinbase-pro.xyz", chain: "Coinbase", reason: "Impersonates Coinbase Pro" },
  { domain: "coinbase-airdrop.com", chain: "Coinbase", reason: "Fake Coinbase airdrop" },
  { domain: "coinbasewallet-login.com", chain: "Coinbase", reason: "Fake Coinbase login" },

  // OpenSea
  { domain: "opensea-nft.com", chain: "OpenSea", reason: "Fake OpenSea site" },
  { domain: "0pensea.io", chain: "OpenSea", reason: "Typosquatting OpenSea" },
  { domain: "opensea-mint.xyz", chain: "OpenSea", reason: "Fake OpenSea mint" },
  { domain: "opensea-support.com", chain: "OpenSea", reason: "Fake OpenSea support" },

  // Polygon
  { domain: "polygon-airdrop.com", chain: "Polygon", reason: "Fake Polygon airdrop" },
  { domain: "matic-bridge.io", chain: "Polygon", reason: "Fake Polygon bridge" },
  { domain: "polygon-bridge.xyz", chain: "Polygon", reason: "Fake Polygon bridge" },
  { domain: "polygon-claim.com", chain: "Polygon", reason: "Fake Polygon claim" },

  // Solana
  { domain: "solana-airdrop.com", chain: "Solana", reason: "Fake Solana airdrop" },
  { domain: "solana-claim.io", chain: "Solana", reason: "Fake Solana claim" },
  { domain: "solanawallet.xyz", chain: "Solana", reason: "Fake Solana wallet" },
  { domain: "phantom-wallet.io", chain: "Solana", reason: "Fake Phantom wallet" },
  { domain: "phantom-airdrop.com", chain: "Solana", reason: "Fake Phantom airdrop" },

  // BNB Chain
  { domain: "bnb-airdrop.com", chain: "BNB Chain", reason: "Fake BNB airdrop" },
  { domain: "bsc-bridge.xyz", chain: "BNB Chain", reason: "Fake BSC bridge" },
  { domain: "binancesmartchain.xyz", chain: "BNB Chain", reason: "Fake Binance Smart Chain" },
  { domain: "pancakeswap-airdrop.com", chain: "BNB Chain", reason: "Fake PancakeSwap airdrop" },

  // Optimism
  { domain: "optimism-airdrop.com", chain: "Optimism", reason: "Fake Optimism airdrop" },
  { domain: "optimism-bridge.xyz", chain: "Optimism", reason: "Fake Optimism bridge" },
  { domain: "op-claim.io", chain: "Optimism", reason: "Fake Optimism claim" },
  { domain: "optimismone.xyz", chain: "Optimism", reason: "Impersonates Optimism" },

  // Avalanche
  { domain: "avalanche-airdrop.com", chain: "Avalanche", reason: "Fake Avalanche airdrop" },
  { domain: "avax-bridge.io", chain: "Avalanche", reason: "Fake Avalanche bridge" },
  { domain: "avalanche-claim.xyz", chain: "Avalanche", reason: "Fake Avalanche claim" },
  { domain: "avax-airdrop.net", chain: "Avalanche", reason: "Fake Avalanche airdrop" },

  // Chainlink
  { domain: "chainlink-airdrop.com", chain: "Chainlink", reason: "Fake Chainlink airdrop" },
  { domain: "link-claim.io", chain: "Chainlink", reason: "Fake Chainlink claim" },

  // Polkadot
  { domain: "polkadot-airdrop.com", chain: "Polkadot", reason: "Fake Polkadot airdrop" },
  { domain: "dot-claim.io", chain: "Polkadot", reason: "Fake Polkadot claim" },
  { domain: "polkadot-bridge.xyz", chain: "Polkadot", reason: "Fake Polkadot bridge" },

  // Cosmos
  { domain: "cosmos-airdrop.com", chain: "Cosmos", reason: "Fake Cosmos airdrop" },
  { domain: "atom-claim.io", chain: "Cosmos", reason: "Fake Cosmos claim" },

  // Near
  { domain: "near-airdrop.com", chain: "Near", reason: "Fake Near airdrop" },
  { domain: "nearprotocol-claim.xyz", chain: "Near", reason: "Fake Near claim" },

  // Fantom
  { domain: "fantom-airdrop.com", chain: "Fantom", reason: "Fake Fantom airdrop" },
  { domain: "ftm-bridge.io", chain: "Fantom", reason: "Fake Fantom bridge" },

  // zkSync
  { domain: "zksync-airdrop.com", chain: "zkSync", reason: "Fake zkSync airdrop" },
  { domain: "zksync-bridge.xyz", chain: "zkSync", reason: "Fake zkSync bridge" },
  { domain: "zksync-claim.io", chain: "zkSync", reason: "Fake zkSync claim" },

  // StarkNet
  { domain: "starknet-airdrop.com", chain: "StarkNet", reason: "Fake StarkNet airdrop" },
  { domain: "stark-claim.io", chain: "StarkNet", reason: "Fake StarkNet claim" },

  // Base
  { domain: "base-airdrop.com", chain: "Base", reason: "Fake Base airdrop" },
  { domain: "base-bridge.xyz", chain: "Base", reason: "Fake Base bridge" },
  { domain: "basechain-claim.io", chain: "Base", reason: "Fake Base claim" },

  // Scroll
  { domain: "scroll-airdrop.com", chain: "Scroll", reason: "Fake Scroll airdrop" },
  { domain: "scroll-bridge.xyz", chain: "Scroll", reason: "Fake Scroll bridge" },

  // Linea
  { domain: "linea-airdrop.com", chain: "Linea", reason: "Fake Linea airdrop" },
  { domain: "linea-bridge.xyz", chain: "Linea", reason: "Fake Linea bridge" },

  // Aptos
  { domain: "aptos-airdrop.com", chain: "Aptos", reason: "Fake Aptos airdrop" },
  { domain: "apt-claim.io", chain: "Aptos", reason: "Fake Aptos claim" },

  // Sui
  { domain: "sui-airdrop.com", chain: "Sui", reason: "Fake Sui airdrop" },
  { domain: "sui-claim.xyz", chain: "Sui", reason: "Fake Sui claim" },

  // Aave
  { domain: "aave-airdrop.com", chain: "Aave", reason: "Fake Aave airdrop" },
  { domain: "aave-claim.io", chain: "Aave", reason: "Fake Aave claim" },

  // Curve
  { domain: "curve-airdrop.com", chain: "Curve", reason: "Fake Curve airdrop" },
  { domain: "curvefi-claim.xyz", chain: "Curve", reason: "Fake Curve claim" },

  // WalletConnect
  { domain: "wallet-connect.xyz", chain: "WalletConnect", reason: "Fake WalletConnect" },
  { domain: "walletconnect-login.com", chain: "WalletConnect", reason: "Fake WalletConnect login" },
  { domain: "walletconnect-verify.com", chain: "WalletConnect", reason: "Fake WalletConnect verification" },

  // Generic
  { domain: "web3-airdrop.com", chain: "Generic", reason: "Generic Web3 fake airdrop" },
  { domain: "defi-claim.io", chain: "Generic", reason: "Generic DeFi fake claim" },
  { domain: "nft-mint-free.com", chain: "Generic", reason: "Fake Free NFT mint" },
  { domain: "crypto-airdrop.xyz", chain: "Generic", reason: "Fake Crypto airdrop" },
  { domain: "connect-wallet.xyz", chain: "Generic", reason: "Fake Wallet connection" },
  { domain: "free-crypto-claim.com", chain: "Generic", reason: "Fake Free Crypto claim" },
  { domain: "seed-phrase-verify.com", chain: "Generic", reason: "Seed phrase phishing site" }
];

export const SAFE_DOMAINS: string[] = [
  "arbitrum.io", "bridge.arbitrum.io", "offchainlabs.com", "arbitrum.foundation",
  "ethereum.org", "etherscan.io", "metamask.io", "phantom.app", "rainbow.me",
  "rabby.io", "trustwallet.com", "uniswap.org", "app.uniswap.org", "curve.fi",
  "aave.com", "lido.fi", "blur.io", "opensea.io", "coinbase.com", "binance.com",
  "kraken.com", "polygon.technology", "polygonscan.com", "solana.com", "avalabs.org",
  "optimism.io", "bnbchain.org", "near.org", "fantom.foundation", "zksync.io",
  "starknet.io", "base.org", "scroll.io", "linea.build", "walletconnect.com",
  "alchemy.com", "infura.io", "chainlink.com", "across.to", "hop.exchange", "stargate.finance"
];

export function checkAllowlist(hostname: string): boolean {
  const lowerHost = hostname.toLowerCase();
  return SAFE_DOMAINS.some(domain =>
    lowerHost === domain || lowerHost.endsWith(`.${domain}`)
  );
}

export function checkBlocklist(hostname: string): BlocklistEntry | null {
  const lowerHost = hostname.toLowerCase();
  for (const entry of PHISHING_DOMAINS) {
    if (lowerHost === entry.domain || lowerHost.endsWith(`.${entry.domain}`)) {
      return entry;
    }
  }
  return null;
}
