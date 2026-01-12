# Setup (Clean-room obfuscated sub-project)

This guide is for the clean-room sub-project located at:

- `certificate-blockchain/crushhanzo/`

Important:

- This sub-project **does NOT deploy** a new smart contract by default.
- The frontend and optional Hardhat scripts **attach to your existing deployed Sepolia contract**.

---

## 0) Prerequisites (required)

- MetaMask installed
- MetaMask network: **Sepolia**
- Sepolia test ETH (for gas)
- Node.js (recommended: Node 20 LTS)

Optional (Windows + nvm-windows):

```powershell
nvm install 20.11.1
nvm use 20.11.1
node -v
```

---

## 1) Configure your deployed contract address (required)

Edit:

- `crushhanzo/hanzoFlux/slogohash/hanzoid.js`

Replace:

- `YOUR_CONTRACT_ADDRESS_HERE`

With:

- Your existing deployed Sepolia contract address (example format: `0x1234...abcd`)

Notes:

- If the address is wrong, the UI will show errors like invalid address / contract not found.

---

## 2) Run the frontend locally (required)

From `certificate-blockchain/crushhanzo/`:

```powershell
py -m http.server 5500 --directory hanzoFlux
```

Open in browser:

- http://127.0.0.1:5500

Expected:

- The page loads with buttons/forms.
- If you see a directory listing, you are serving the wrong folder.

---

## 3) Use the UI (end-to-end flow)

### 3.1 Connect wallet

1. Click **Connect Wallet**
2. Approve in MetaMask
3. Ensure MetaMask is on **Sepolia**

Expected:

- Banner shows you are connected to Sepolia.

### 3.2 Verify a certificate (public)

1. Enter a Certificate ID
2. Click **Verify Certificate**

Expected:

- Shows VALID / INVALID / REVOKED
- Shows details (student name, course name, issue date, revocation)

### 3.3 Issue a certificate (admin only)

The **Issue** and **Revoke** section is only visible if your connected wallet is the contract **owner**.

1. Connect the **same wallet** that deployed the contract
2. Enter Student Name + Course Name
3. Click **Issue Certificate** and confirm the transaction

Expected:

- A success message with the new Certificate ID

### 3.4 Revoke a certificate (admin only)

1. Enter Certificate ID
2. Click **Revoke Certificate** and confirm the transaction

Expected:

- Success message
- After revoke, Verify should show **REVOKED**

---

## 4) Optional: install Node deps (only needed for Hardhat scripts)

If you want to use the optional Hardhat scripts in `hitmanGate/`, install dependencies.

From `certificate-blockchain/crushhanzo/`:

```powershell
npm install
```

Notes:

- This will generate `package-lock.json` inside `crushhanzo/`.

---

## 5) Optional: Hardhat attach scripts (NO redeploy)

These scripts **do not deploy** a new contract.
They only attach to your existing deployed address (`$env:crushe1`).

### 5.1 Set environment variables (PowerShell)

```powershell
$env:hanzoid = "YOUR_SEPOLIA_RPC_URL"
$env:hitmanVault = "YOUR_PRIVATE_KEY"  # with or without 0x
$env:crushe1 = "YOUR_DEPLOYED_CONTRACT_ADDRESS"
```

Security notes:

- Do NOT commit your private key.
- Prefer a test wallet with limited funds.

### 5.2 Read-only check (owner + verify)

```powershell
npm run crushex
```

Expected:

- Prints `owner: 0x...`
- Attempts `verify(1)` (may fail if certificate 1 doesn't exist; that is ok)

### 5.3 Issue a sample certificate (writes on-chain)

This requires your private key wallet to be the contract owner.

```powershell
npm run hitman
```

Expected:

- Prints a transaction hash

---

## 6) Troubleshooting

- **Wrong network banner**
  - Switch MetaMask to Sepolia.

- **Admin section not visible**
  - You are not connected with the contract owner wallet.

- **"Missing config" / contract address invalid**
  - Re-check `hanzoFlux/slogohash/hanzoid.js` and ensure the address is a valid `0x...` address.

- **Directory listing instead of UI**
  - Run the server exactly like:
    - `py -m http.server 5500 --directory hanzoFlux`

- **Transaction rejected / insufficient funds**
  - Reject: you clicked Reject in MetaMask.
  - Insufficient funds: add Sepolia ETH to your wallet.

---

## 7) Docker run (static frontend only)

This Docker setup serves only the static site:

- `crushhanzo/hanzoFlux/`

### 7.1 Build

Run from `certificate-blockchain/crushhanzo/`:

```powershell
docker build -t crushhanzo .
```

### 7.2 Run

```powershell
docker run --rm -p 8080:8080 -e PORT=8080 crushhanzo
```

Open:

- http://127.0.0.1:8080
