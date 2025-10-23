# 🎲 DiceMint — Play-to-Earn Web3 NFT Dice Game (Powered by Hedera)

**DiceMint** is a decentralized play-to-earn game built on **Hedera Hashgraph**.  
Players roll digital dice to test their luck, and every lucky roll can mint an **NFT reward** or earn **$DICE tokens**.  
All gameplay events, transactions, and NFT ownership records are **verifiable on-chain** through the **Mirror Node API**.  

---

## 🌟 Overview

**DiceMint** combines gaming, NFTs, and Web3 in one interactive dApp.  
Players connect their **HashPack Wallet**, roll dice via a **Hedera Smart Contract**, and receive **HTS NFTs** as rewards for winning rolls.  
Every game roll and mint is recorded on-chain and visible via the **Hedera Mirror Node** for transparency.

---

## ✨ Key Features

### 🎮 Gameplay
- Roll a digital dice to test your luck (randomized result from 1–6)
- Smart Contract determines if the player wins
- Lucky rolls (e.g., rolling a 6) automatically trigger **NFT minting**

### 💎 NFT Minting
- Mint NFTs via the **Hedera Token Service (HTS)** using REST API `/api/v1/tokens`
- Each NFT represents a collectible dice-themed asset
- NFT metadata includes rarity level and dice result

### 🧾 On-Chain Transparency
- All rolls, mints, and transfers are recorded on **Hedera Mirror Node**
- Players can view verifiable transaction records:
GET /api/v1/transactions?account.id=0.0.xxxx

yaml
Copy code

### 🪙 Tokenized Economy
- **$DICE Token**: Fungible token for in-game rewards
- Players can earn, stake, or redeem $DICE tokens
- Smart contract controls token distribution fairness

### 💼 Wallet Integration
- Seamless **HashPack Wallet** integration using `hashconnect`
- Players can connect wallet, fund game balance, and claim NFTs instantly

---

## 🧩 System Architecture

Frontend (React + TypeScript + TailwindCSS)
│
├── HashPack Wallet (hashconnect)
│ └── Authentication & Payments
│
├── Backend (Node.js + Express)
│ ├── Game logic APIs
│ ├── Smart contract calls
│ ├── NFT minting via Hedera REST API
│ ├── Mirror Node verification
│
├── Hedera Smart Contract Service
│ └── Dice roll randomness + reward validation
│
├── Hedera Token Service (HTS)
│ └── NFT minting & token management
│
└── Mirror Node API
└── On-chain transaction verification

yaml
Copy code

---

## 🪩 Tech Stack

| Layer | Technology |
|--------|-------------|
| **Frontend** | React, TypeScript, TailwindCSS, Framer Motion |
| **Backend** | Node.js, Express |
| **Blockchain** | Hedera Token Service + Smart Contracts |
| **Wallet** | HashPack (`hashconnect` SDK) |
| **Database** | MongoDB / Supabase (for scores & leaderboard) |
| **Storage** | IPFS for NFT metadata |
| **APIs** | Hedera REST API + Mirror Node API |

---

## ⚙️ Setup & Installation

### 1. Clone Repository
```bash
git clone https://github.com/your-username/dicemint-dapp.git
cd dicemint-dapp
