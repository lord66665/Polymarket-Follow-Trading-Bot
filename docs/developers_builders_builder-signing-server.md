# Builder Signing Server - Polymarket Documentation

[Skip to main content](#content-area)

[Polymarket Documentation home page![light logo](https://mintcdn.com/polymarket-292d1b1b/YUHnSq4JdekVofRY/logo/logo-light.svg?fit=max&auto=format&n=YUHnSq4JdekVofRY&q=85&s=a5d3469d0a3a79a41f8d2c92c526ac1a)![dark logo](https://mintcdn.com/polymarket-292d1b1b/YUHnSq4JdekVofRY/logo/logo-dark.svg?fit=max&auto=format&n=YUHnSq4JdekVofRY&q=85&s=4ef5b023ddd4145812e02d98c48e33b6)](/)

Search...

⌘K

* [Main Site](https://polymarket.com)
* [Main Site](https://polymarket.com)

Search...

Navigation

Polymarket Builders Program

Builder Signing Server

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
* [Why Use Remote Signing?](#why-use-remote-signing%3F)
* [Installation](#installation)
* [Prerequisites](#prerequisites)
* [Clone and Install](#clone-and-install)
* [Configuration](#configuration)
* [Environment Variables](#environment-variables)
* [Port Configuration](#port-configuration)
* [Running the Server](#running-the-server)
* [Development Mode](#development-mode)
* [Production Mode](#production-mode)
* [Client Integration](#client-integration)
* [With CLOB Client](#with-clob-client)
* [With Relayer Client](#with-relayer-client)
* [Production Deployment](#production-deployment)
* [Troubleshooting](#troubleshooting)
* [Server Won’t Start](#server-won%E2%80%99t-start)
* [Port Already in Use](#port-already-in-use)
* [Invalid Signature Errors](#invalid-signature-errors)
* [Source Code](#source-code)
* [Support](#support)

Polymarket Builders Program

Builder Signing Server
======================

Self-hosted server for secure remote signing of builder authentication headers

[​](#overview) Overview
-----------------------

The Builder Signing Server is a self-hosted Express.js application that enables remote signing of builder authentication headers. By running this server, you can keep your Builder API credentials secure on your own infrastructure while still allowing your application to sign requests.

This server is designed to work with both the [CLOB Client](https://github.com/Polymarket/clob-client) for order attribution and the [Relayer Client](/developers/builders/relayer-client) for gasless transactions.

[​](#why-use-remote-signing%3F) Why Use Remote Signing?
-------------------------------------------------------

Remote signing provides enhanced security by:

* **Isolating credentials**: Your Builder API keys never leave your secure server
* **Centralized key management**: Manage credentials in one secure location
* **Reduced exposure**: Client applications don’t need direct access to sensitive keys

[​](#installation) Installation
-------------------------------

### [​](#prerequisites) Prerequisites

* **Node.js**: v18 or higher
* **yarn** or npm

### [​](#clone-and-install) Clone and Install

Copy

Ask AI

```
# Clone the repository
git clone https://github.com/Polymarket/builder-signing-server.git
cd builder-signing-server

# Install dependencies
yarn install
```

[​](#configuration) Configuration
---------------------------------

### [​](#environment-variables) Environment Variables

Create a `.env` file in the root directory with your Builder API credentials:

Copy

Ask AI

```
PORT=5001
POLY_BUILDER_API_KEY=your_builder_api_key
POLY_BUILDER_SECRET=your_builder_secret
POLY_BUILDER_PASSPHRASE=your_builder_passphrase
```

**Security**: Never commit your `.env` file to version control. Add it to `.gitignore` to prevent accidental exposure of your credentials.

### [​](#port-configuration) Port Configuration

You can run the server on any port you choose. The default is `5001`, but you can change this by setting the `PORT` environment variable. Make sure to configure your client applications to use the same port:

Copy

Ask AI

```
// In your client application
const builderConfig = new BuilderConfig({
    remoteBuilderConfig: {url: "http://localhost:3000/sign"}
});
```

[​](#running-the-server) Running the Server
-------------------------------------------

### [​](#development-mode) Development Mode

For development with automatic reloading:

Copy

Ask AI

```
yarn start-dev
```

### [​](#production-mode) Production Mode

Build and run the compiled version:

Copy

Ask AI

```
# Start the production server
yarn start
```

The server will start and display:

Copy

Ask AI

```
Builder signing server listening on :5001
```

[​](#client-integration) Client Integration
-------------------------------------------

### [​](#with-clob-client) With CLOB Client

Configure the CLOB client to use your signing server for order attribution:

Copy

Ask AI

```
import { ClobClient } from "@polymarket/clob-client";
import { BuilderConfig } from "@polymarket/builder-signing-sdk";

const builderConfig = new BuilderConfig({
    remoteBuilderConfig: {url: "http://localhost:3000/sign"}
});

const clobClient = new ClobClient(
    host,
    chainId,
    wallet,
    creds,
    SignatureType.POLY_PROXY,
    funderAddress,
    undefined,
    false,
    builderConfig
);

// Orders will automatically use the signing server
const order = await clobClient.createOrder({
    price: 0.40,
    side: Side.BUY,
    size: 5,
    tokenID: "27072675915285915455116137912884489109876947142577610372904917850067886308458"
});

const response = await clobClient.postOrder(order);
```

### [​](#with-relayer-client) With Relayer Client

Configure the relayer client to use your signing server for gasless transactions:

Copy

Ask AI

```
import { RelayClient } from "@polymarket/builder-relayer-client";
import { BuilderConfig } from "@polymarket/builder-signing-sdk";

const builderConfig = new BuilderConfig({
    remoteBuilderConfig: {url: "http://localhost:3000/sign"}
});

const relayClient = new RelayClient(
    relayerUrl,
    chainId,
    wallet,
    builderConfig
);

// Transactions will automatically use the signing server
const response = await relayClient.deploySafe();
const result = await response.wait();
```

[​](#production-deployment) Production Deployment
-------------------------------------------------

[​](#troubleshooting) Troubleshooting
-------------------------------------

### [​](#server-won%E2%80%99t-start) Server Won’t Start

**Issue**: `Error: POLY_BUILDER_API_KEY environment variable is required`
**Solution**: Ensure your `.env` file contains all required variables:

* `POLY_BUILDER_API_KEY`
* `POLY_BUILDER_SECRET`
* `POLY_BUILDER_PASSPHRASE`

### [​](#port-already-in-use) Port Already in Use

**Issue**: `Error: listen EADDRINUSE: address already in use :::5001`
**Solution**: Change the port in your `.env` file:

Copy

Ask AI

```
PORT=5002
```

And update your client configuration accordingly.

### [​](#invalid-signature-errors) Invalid Signature Errors

**Issue**: Client receives invalid signature errors
**Solution**:

1. Verify the request body is being passed correctly as a JSON string
2. Check that the path and method match exactly what the client is sending
3. Ensure your server and client are using the same Builder API credentials

[​](#source-code) Source Code
-----------------------------

The complete source code and additional examples are available on GitHub:

* [Builder Signing Server Repository](https://github.com/Polymarket/builder-signing-server)
* [Builder Signing SDK](https://github.com/Polymarket/builder-signing-sdk)

[​](#support) Support
---------------------

For assistance with the builder signing server:

* Review the [GitHub repository](https://github.com/Polymarket/builder-signing-server)
* Contact [support@polymarket.com](mailto:support@polymarket.com)

[Order Attribution](/developers/builders/order-attribution)[Relayer Client](/developers/builders/relayer-client)

⌘I

[github](https://github.com/polymarket)

[Powered by Mintlify](https://www.mintlify.com?utm_campaign=poweredBy&utm_medium=referral&utm_source=polymarket-292d1b1b)