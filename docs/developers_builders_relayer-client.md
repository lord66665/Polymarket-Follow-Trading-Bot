# Relayer Client - Polymarket Documentation

[Skip to main content](#content-area)

[Polymarket Documentation home page![light logo](https://mintcdn.com/polymarket-292d1b1b/YUHnSq4JdekVofRY/logo/logo-light.svg?fit=max&auto=format&n=YUHnSq4JdekVofRY&q=85&s=a5d3469d0a3a79a41f8d2c92c526ac1a)![dark logo](https://mintcdn.com/polymarket-292d1b1b/YUHnSq4JdekVofRY/logo/logo-dark.svg?fit=max&auto=format&n=YUHnSq4JdekVofRY&q=85&s=4ef5b023ddd4145812e02d98c48e33b6)](/)

Search...

⌘K

* [Main Site](https://polymarket.com)
* [Main Site](https://polymarket.com)

Search...

Navigation

Polymarket Builders Program

Relayer Client

[User Guide](/polymarket-learn/get-started/what-is-polymarket)[For Developers](/quickstart/introduction/main)[Changelog](/changelog/changelog)

* [Polymarket](https://polymarket.com)
* [Discord Community](https://discord.gg/polymarket)
* [Twitter](https://x.com/polymarket)

##### Developer Quickstart

* [Developer Quickstart](/quickstart/introduction/main)
* [Your First Order](/quickstart/orders/first-order)
* [Glossary](/quickstart/introduction/definitions)
* [API Rate Limits](/quickstart/introduction/rate-limits)
* [Endpoints](/developers/CLOB/endpoints)

##### Polymarket Builders Program

* [Builder Program Introduction](/developers/builders/builder-intro)
* [Builder Profile & Keys](/developers/builders/builder-profile)
* [Order Attribution](/developers/builders/order-attribution)
* [Builder Signing Server](/developers/builders/builder-signing-server)
* [Relayer Client](/developers/builders/relayer-client)

##### Central Limit Order Book

* [CLOB Introduction](/developers/CLOB/introduction)
* [Status](/developers/CLOB/status)
* [Clients](/developers/CLOB/clients)
* [Authentication](/developers/CLOB/authentication)

##### CLOB Requests

* Orderbook
* Pricing
* Spreads

##### Order Manipulation

* [Orders Overview](/developers/CLOB/orders/orders)
* [Place Single Order](/developers/CLOB/orders/create-order)
* [Place Multiple Orders (Batching)](/developers/CLOB/orders/create-order-batch)
* [Get Order](/developers/CLOB/orders/get-order)
* [Get Active Orders](/developers/CLOB/orders/get-active-order)
* [Check Order Reward Scoring](/developers/CLOB/orders/check-scoring)
* [Cancel Orders(s)](/developers/CLOB/orders/cancel-orders)
* [Onchain Order Info](/developers/CLOB/orders/onchain-order-info)

##### Trades

* [Trades Overview](/developers/CLOB/trades/trades-overview)
* [Get Trades](/developers/CLOB/trades/trades)

##### Websocket

* [WSS Overview](/developers/CLOB/websocket/wss-overview)
* [WSS Quickstart](/quickstart/websocket/WSS-Quickstart)
* [WSS Authentication](/developers/CLOB/websocket/wss-auth)
* [User Channel](/developers/CLOB/websocket/user-channel)
* [Market Channel](/developers/CLOB/websocket/market-channel)

##### Real Time Data Stream

* [RTDS Overview](/developers/RTDS/RTDS-overview)
* [RTDS Crypto Prices](/developers/RTDS/RTDS-crypto-prices)
* [RTDS Comments](/developers/RTDS/RTDS-comments)

##### Gamma Structure

* [Overview](/developers/gamma-markets-api/overview)
* [Gamma Structure](/developers/gamma-markets-api/gamma-structure)
* [Fetching Markets](/developers/gamma-markets-api/fetch-markets-guide)

##### Gamma Endpoints

* Health
* Sports
* Tags
* Events
* Markets
* Series
* Comments
* Search

##### Data-API

* Health
* Core
* Misc

##### Subgraph

* [Overview](/developers/subgraph/overview)

##### Resolution

* [Resolution](/developers/resolution/UMA)

##### Rewards

* [Liquidity Rewards](/developers/rewards/overview)

##### Conditional Token Frameworks

* [Overview](/developers/CTF/overview)
* [Splitting USDC](/developers/CTF/split)
* [Merging Tokens](/developers/CTF/merge)
* [Reedeeming Tokens](/developers/CTF/redeem)
* [Deployment and Additional Information](/developers/CTF/deployment-resources)

##### Proxy Wallets

* [Proxy wallet](/developers/proxy-wallet)

##### Negative Risk

* [Overview](/developers/neg-risk/overview)

On this page

* [Overview](#overview)
* [Installation](#installation)
* [Quick Start](#quick-start)
* [Relayer URL](#relayer-url)
* [Basic Setup](#basic-setup)
* [Remote Signing](#remote-signing)
* [Core Features](#core-features)
* [Deploying Safe Wallets](#deploying-safe-wallets)
* [Setting Token Approvals](#setting-token-approvals)
* [Monitoring Transaction Status](#monitoring-transaction-status)
* [Transaction States](#transaction-states)
* [CTF Operations](#ctf-operations)
* [Split Positions](#split-positions)
* [Merge Positions](#merge-positions)
* [Redeem Positions](#redeem-positions)
* [Transaction Metadata](#transaction-metadata)
* [TypeScript Types](#typescript-types)
* [Contract Addresses](#contract-addresses)
* [Polygon Mainnet](#polygon-mainnet)
* [Resources](#resources)
* [TypeScript](#typescript)
* [Python](#python)
* [Additional Resources](#additional-resources)
* [Support](#support)

Polymarket Builders Program

Relayer Client
==============

Use Polymarket’s Polygon relayer to execute gasless transactions for your users

[​](#overview) Overview
-----------------------

The Polymarket Relayer Client allows builders to route on-chain transactions through Polymarket’s Polygon relayer infrastructure. This provides several key benefits:

* **Gasless Transactions**: Polymarket pays for all gas fees on your behalf
* **Safe Wallet Deployment**: Deploy *Safe Wallets* for your users and customers
* **Token Approvals**: Set allowances for trading tokens
* **CTF Operations**: Execute Conditional Token Framework (CTF) operations including:
  + Splitting positions
  + Merging positions
  + Redeeming positions
  + Converting positions

[​](#installation) Installation
-------------------------------

TypeScript

Python

Copy

Ask AI

```
npm install @polymarket/builder-relayer-client
# or
pnpm install @polymarket/builder-relayer-client
```

[​](#quick-start) Quick Start
-----------------------------

### [​](#relayer-url) Relayer URL

The Polymarket relayer is publicly available at:

Copy

Ask AI

```
https://relayer-v2.polymarket.com/
```

### [​](#basic-setup) Basic Setup

The relayer client is available for both TypeScript and Python:

Ethers v5

Viem

Python

Copy

Ask AI

```
import { ethers } from "ethers";
import { RelayClient } from "@polymarket/builder-relayer-client";
import { BuilderApiKeyCreds, BuilderConfig } from "@polymarket/builder-signing-sdk";

const relayerUrl = process.env.POLYMARKET_RELAYER_URL;
const chainId = 137; // Polygon mainnet

// Create wallet
const provider = new ethers.providers.JsonRpcProvider(process.env.RPC_URL);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

// Configure builder credentials
const builderCreds: BuilderApiKeyCreds = {
    key: process.env.BUILDER_API_KEY!,
    secret: process.env.BUILDER_SECRET!,
    passphrase: process.env.BUILDER_PASS_PHRASE!
};

const builderConfig = new BuilderConfig({
    localBuilderCreds: builderCreds
});

// Initialize client
const client = new RelayClient(relayerUrl, chainId, wallet, builderConfig);
```

### [​](#remote-signing) Remote Signing

For enhanced security, you can use remote signing to keep your builder credentials on a secure server:

TypeScript

Python

Copy

Ask AI

```
import { BuilderConfig } from "@polymarket/builder-signing-sdk";

const builderConfig = new BuilderConfig({
    remoteBuilderConfig: {url: "http://localhost:3000/sign"}
});

const client = new RelayClient(relayerUrl, chainId, wallet, builderConfig);
```

[​](#core-features) Core Features
---------------------------------

### [​](#deploying-safe-wallets) Deploying Safe Wallets

Deploy a Safe wallet for your user with a single call. Polymarket pays the gas fees:

TypeScript

Python

Copy

Ask AI

```
const response = await client.deploySafe();
const result = await response.wait();

if (result) {
    console.log("Safe deployed successfully!");
    console.log("Transaction Hash:", result.transactionHash);
    console.log("Safe Address:", result.proxyAddress);
} else {
    console.log("Safe deployment failed");
}
```

### [​](#setting-token-approvals) Setting Token Approvals

Set token allowances to enable trading. This example approves USDC spending for the Conditional Token Framework:

TypeScript

Copy

Ask AI

```
import { ethers } from "ethers";
import { Interface } from "ethers/lib/utils";
import { OperationType, SafeTransaction } from "@polymarket/builder-relayer-client";

// Define ERC20 approval interface
const erc20Interface = new Interface([{
    "constant": false,
    "inputs": [
        {"name": "_spender", "type": "address"},
        {"name": "_value", "type": "uint256"}
    ],
    "name": "approve",
    "outputs": [{"name": "", "type": "bool"}],
    "payable": false,
    "stateMutability": "nonpayable",
    "type": "function"
}]);

// Create approval transaction
function createApprovalTransaction(
    tokenAddress: string,
    spenderAddress: string
): SafeTransaction {
    return {
        to: tokenAddress,
        operation: OperationType.Call,
        data: erc20Interface.encodeFunctionData("approve", [
            spenderAddress,
            ethers.constants.MaxUint256
        ]),
        value: "0"
    };
}

// Execute the approval
const usdcAddress = "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174";
const ctfAddress = "0x4d97dcd97ec945f40cf65f87097ace5ea0476045";

const approvalTx = createApprovalTransaction(usdcAddress, ctfAddress);
const response = await client.executeSafeTransactions(
    [approvalTx],
    "Approve USDC for CTF"
);

const result = await response.wait();
console.log("Approval completed:", result?.transactionHash);
```

### [​](#monitoring-transaction-status) Monitoring Transaction Status

The relayer client provides built-in transaction monitoring:

TypeScript

Python

Copy

Ask AI

```
// Automatic waiting (recommended)
const response = await client.executeSafeTransactions(transactions);
const result = await response.wait();

if (result) {
    console.log("Transaction confirmed:", result.transactionHash);
    console.log("Transaction state:", result.state);
} else {
    console.log("Transaction failed or timed out");
}
```

[​](#transaction-states) Transaction States
-------------------------------------------

Transactions move through the following states:

* `STATE_NEW`: Transaction received by relayer
* `STATE_EXECUTED`: Transaction executed on-chain
* `STATE_MINED`: Transaction included in a block
* `STATE_CONFIRMED`: Transaction confirmed (final state)
* `STATE_FAILED`: Transaction failed (terminal state)
* `STATE_INVALID`: Transaction rejected as invalid (terminal state)

[​](#ctf-operations) CTF Operations
-----------------------------------

The relayer client enables you to execute Conditional Token Framework operations for your users:

### [​](#split-positions) Split Positions

Split collateral tokens into conditional tokens representing different outcomes:

Copy

Ask AI

```
import { Interface } from "ethers/lib/utils";
import { OperationType, SafeTransaction } from "@polymarket/builder-relayer-client";

const ctfInterface = new Interface([
    "function splitPosition(address collateralToken, bytes32 parentCollectionId, bytes32 conditionId, uint[] partition, uint amount)"
]);

const splitTx: SafeTransaction = {
    to: ctfAddress,
    operation: OperationType.Call,
    data: ctfInterface.encodeFunctionData("splitPosition", [
        collateralToken,
        parentCollectionId,
        conditionId,
        partition,
        amount
    ]),
    value: "0"
};

const response = await client.executeSafeTransactions([splitTx], "Split position");
const result = await response.wait();
```

### [​](#merge-positions) Merge Positions

Merge conditional tokens back into collateral:

Copy

Ask AI

```
const ctfInterface = new Interface([
    "function mergePositions(address collateralToken, bytes32 parentCollectionId, bytes32 conditionId, uint[] partition, uint amount)"
]);

const mergeTx: SafeTransaction = {
    to: ctfAddress,
    operation: OperationType.Call,
    data: ctfInterface.encodeFunctionData("mergePositions", [
        collateralToken,
        parentCollectionId,
        conditionId,
        partition,
        amount
    ]),
    value: "0"
};

const response = await client.executeSafeTransactions([mergeTx], "Merge position");
const result = await response.wait();
```

### [​](#redeem-positions) Redeem Positions

Redeem winning conditional tokens for collateral after market resolution:

Copy

Ask AI

```
const ctfInterface = new Interface([
    "function redeemPositions(address collateralToken, bytes32 parentCollectionId, bytes32 conditionId, uint[] indexSets)"
]);

const redeemTx: SafeTransaction = {
    to: ctfAddress,
    operation: OperationType.Call,
    data: ctfInterface.encodeFunctionData("redeemPositions", [
        collateralToken,
        parentCollectionId,
        conditionId,
        indexSets
    ]),
    value: "0"
};

const response = await client.executeSafeTransactions([redeemTx], "Redeem position");
const result = await response.wait();
```

### [​](#transaction-metadata) Transaction Metadata

Use descriptive metadata to track transaction purposes:

Metadata is limited to 500 characters or less

Copy

Ask AI

```
await client.executeSafeTransactions(
    transactions,
    "User deposit: 100 USDC for market ABC123"
);
```

[​](#typescript-types) TypeScript Types
---------------------------------------

The relayer client is fully typed. Key types include:

Copy

Ask AI

```
interface SafeTransaction {
    to: string;
    operation: OperationType;
    data: string;
    value: string;
}

enum OperationType {
    Call = 0,
    DelegateCall = 1
}

enum RelayerTransactionState {
    STATE_NEW = "STATE_NEW",
    STATE_EXECUTED = "STATE_EXECUTED",
    STATE_MINED = "STATE_MINED",
    STATE_CONFIRMED = "STATE_CONFIRMED",
    STATE_FAILED = "STATE_FAILED",
    STATE_INVALID = "STATE_INVALID"
}

interface RelayerTransaction {
    transactionID: string;
    transactionHash: string;
    from: string;
    to: string;
    proxyAddress: string;
    data: string;
    state: string;
    type: string;
    metadata: string;
    createdAt: Date;
    updatedAt: Date;
}
```

[​](#contract-addresses) Contract Addresses
-------------------------------------------

### [​](#polygon-mainnet) Polygon Mainnet

* **USDC**: `0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174`
* **CTF (Conditional Token Framework)**: `0x4d97dcd97ec945f40cf65f87097ace5ea0476045`
* **CTF Exchange**: `0x4bFb41d5B3570DeFd03C39a9A4D8dE6Bd8B8982E`
* **Neg Risk CTF Exchange**: `0xC5d563A36AE78145C45a50134d48A1215220f80a`

These addresses are commonly used for token approvals and CTF operations.

[​](#resources) Resources
-------------------------

### [​](#typescript) TypeScript

* [Builder Relayer Client Repository](https://github.com/Polymarket/builder-relayer-client)
* [Example Code](https://github.com/Polymarket/builder-relayer-client/tree/main/examples)

### [​](#python) Python

* [Python Builder Relayer Client Repository](https://github.com/Polymarket/py-builder-relayer-client)
* [Example Code](https://github.com/Polymarket/py-builder-relayer-client/tree/main/examples)

### [​](#additional-resources) Additional Resources

* [Order Attribution Guide](/developers/builders/order-attribution)

[​](#support) Support
---------------------

If you encounter issues or have questions about using the relayer client, please contact [support@polymarket.com](mailto:support@polymarket.com).

[Builder Signing Server](/developers/builders/builder-signing-server)[CLOB Introduction](/developers/CLOB/introduction)

⌘I

[github](https://github.com/polymarket)

[Powered by Mintlify](https://www.mintlify.com?utm_campaign=poweredBy&utm_medium=referral&utm_source=polymarket-292d1b1b)