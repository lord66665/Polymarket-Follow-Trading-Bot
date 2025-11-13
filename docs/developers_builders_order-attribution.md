# Order Attribution - Polymarket Documentation

[Skip to main content](#content-area)

[Polymarket Documentation home page![light logo](https://mintcdn.com/polymarket-292d1b1b/YUHnSq4JdekVofRY/logo/logo-light.svg?fit=max&auto=format&n=YUHnSq4JdekVofRY&q=85&s=a5d3469d0a3a79a41f8d2c92c526ac1a)![dark logo](https://mintcdn.com/polymarket-292d1b1b/YUHnSq4JdekVofRY/logo/logo-dark.svg?fit=max&auto=format&n=YUHnSq4JdekVofRY&q=85&s=4ef5b023ddd4145812e02d98c48e33b6)](/)

Search...

⌘K

* [Main Site](https://polymarket.com)
* [Main Site](https://polymarket.com)

Search...

Navigation

Polymarket Builders Program

Order Attribution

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
* [Builder API Credentials](#builder-api-credentials)
* [Signing Methods](#signing-methods)
* [Remote Signing (Recommended)](#remote-signing-recommended)
* [Local Signing](#local-signing)
* [Authentication Headers](#authentication-headers)
* [Using Our SDKs](#using-our-sdks)
* [Next Steps](#next-steps)

Polymarket Builders Program

Order Attribution
=================

Learn how to attribute customer orders to your builder account using authentication headers

[​](#overview) Overview
-----------------------

The order attribution system allows builders to attach custom headers to their customer orders before posting them to the CLOB. These additional headers enable Polymarket to attribute orders to your specific builder account, providing visibility into which orders originate from your platform.

[​](#builder-api-credentials) Builder API Credentials
-----------------------------------------------------

Each builder will receive Builder API Key Credentials that look like this:

Copy

Ask AI

```
interface BuilderApiKeyCreds {
    key: string;
    secret: string;
    passphrase: string;
}

// Example structure
const builderCreds = {
    key: "xxxxx.....",
    secret: "xxxxx.....",
    passphrase: "xxxxx....."
};
```

**Security Notice**: Your Builder API keys must be kept secure. We provide both local and remote signing methods to help you protect these credentials.

[​](#signing-methods) Signing Methods
-------------------------------------

There are two methods available for signing orders and adding attribution headers: **Remote Signing** and **Local Signing**.

### [​](#remote-signing-recommended) Remote Signing (Recommended)

Remote signing is the recommended approach for protecting your Builder API credentials. With this method, your credentials never leave your secure server.
**How it works:**

1. Your customer signs an order payload (ready to be sent to the CLOB)
2. Instead of sending directly to the CLOB, the signed payload is sent to your builder signing server
3. Your builder signing server uses your Builder API keys to cryptographically sign the entire payload and adds the authentication headers
4. The fully signed payload (signed by both your customer and you as the builder) is then sent to the CLOB

**Implementation:**
We provide a complete server implementation in the [@polymarket/builder-signing-server](https://github.com/Polymarket/builder-signing-server) repository.

Copy

Ask AI

```
import { ClobClient } from "@polymarket/clob-client";
import { BuilderConfig } from "@polymarket/builder-signing-sdk";

// Basic remote signing configuration
const builderConfig = new BuilderConfig({
    remoteBuilderConfig: {url: "http://localhost:3000/sign"}
});

// Or with optional authorization token for added security
const builderConfigWithAuth = new BuilderConfig({
    remoteBuilderConfig: {url: "http://localhost:3000/sign", token: "XXXX-XXXX-XXXX"}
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
    builderConfig // or builderConfigWithAuth
);

// Create and post order - headers are added automatically
const order = await clobClient.createOrder({
    price: 0.40,
    side: Side.BUY,
    size: 5,
    tokenID: "27072675915285915455116137912884489109876947142577610372904917850067886308458"
});

const response = await clobClient.postOrder(order);
```

**Remote Builder Configuration:**

Copy

Ask AI

```
interface RemoteBuilderConfig {
    url: string;              // URL of your signing server
    token?: string;           // Optional authorization token
}
```

The optional `token` parameter allows you to add an authorization header to requests sent to your signing server, providing an additional layer of security.

### [​](#local-signing) Local Signing

If you control the entire order placement flow (including signing for your customers), you can sign orders locally before sending them to the CLOB.
**How it works:**

1. Your system creates and signs the order on behalf of your customer
2. Your system uses your Builder API credentials locally to add authentication headers
3. The complete signed order with builder headers is sent directly to the CLOB

**Implementation:**

Copy

Ask AI

```
import { ClobClient } from "@polymarket/clob-client";
import { BuilderConfig, BuilderApiKeyCreds } from "@polymarket/builder-signing-sdk";

// Configure with local builder credentials
const builderCreds: BuilderApiKeyCreds = {
    key: process.env.POLY_BUILDER_API_KEY!,
    secret: process.env.POLY_BUILDER_SECRET!,
    passphrase: process.env.POLY_BUILDER_PASSPHRASE!
};

const builderConfig: BuilderConfig = {
    localBuilderCreds: builderCreds
};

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

// Create and post order - headers are added automatically
const order = await clobClient.createOrder({
    price: 0.40,
    side: Side.BUY,
    size: 5,
    tokenID: "27072675915285915455116137912884489109876947142577610372904917850067886308458"
});

const response = await clobClient.postOrder(order);
```

[​](#authentication-headers) Authentication Headers
---------------------------------------------------

The builder signing process adds the following headers to each order request:

* `POLY_BUILDER_API_KEY`: Your builder API key
* `POLY_BUILDER_TIMESTAMP`: Unix timestamp of when the signature was created
* `POLY_BUILDER_PASSPHRASE`: Your builder passphrase
* `POLY_BUILDER_SIGNATURE`: HMAC signature of the request

These headers are automatically generated and attached by the SDK - you don’t need to construct them manually.

[​](#using-our-sdks) Using Our SDKs
-----------------------------------

**Important**: We strongly recommend using our official SDKs and server implementations. You **do not** need to implement the signing logic yourself.

We provide the following packages to handle all signing and header injection:

* **[@polymarket/builder-signing-sdk](https://github.com/Polymarket/builder-signing-sdk)**: Core signing functionality
* **[@polymarket/builder-signing-server](https://github.com/Polymarket/builder-signing-server)**: Production-ready remote signing server
* **[@polymarket/clob-client](https://github.com/Polymarket/clob-client)**: Updated CLOB client with built-in builder support

All examples in this documentation use these official packages to ensure security and reliability.

[​](#next-steps) Next Steps
---------------------------

* Set up your [builder signing server](https://github.com/Polymarket/builder-signing-server) for remote signing
* Review the [complete examples](https://github.com/Polymarket/clob-client/tree/main/examples) in the CLOB client repository
* Contact [support@polymarket.com](mailto:support@polymarket.com) if you need assistance

[Builder Profile & Keys](/developers/builders/builder-profile)[Builder Signing Server](/developers/builders/builder-signing-server)

⌘I

[github](https://github.com/polymarket)

[Powered by Mintlify](https://www.mintlify.com?utm_campaign=poweredBy&utm_medium=referral&utm_source=polymarket-292d1b1b)