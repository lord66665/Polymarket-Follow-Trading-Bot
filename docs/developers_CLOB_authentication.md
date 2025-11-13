# Authentication - Polymarket Documentation

[Skip to main content](#content-area)

[Polymarket Documentation home page![light logo](https://mintcdn.com/polymarket-292d1b1b/YUHnSq4JdekVofRY/logo/logo-light.svg?fit=max&auto=format&n=YUHnSq4JdekVofRY&q=85&s=a5d3469d0a3a79a41f8d2c92c526ac1a)![dark logo](https://mintcdn.com/polymarket-292d1b1b/YUHnSq4JdekVofRY/logo/logo-dark.svg?fit=max&auto=format&n=YUHnSq4JdekVofRY&q=85&s=4ef5b023ddd4145812e02d98c48e33b6)](/)

Search...

⌘K

* [Main Site](https://polymarket.com)
* [Main Site](https://polymarket.com)

Search...

Navigation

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

* [L1: Private Key Authentication](#l1%3A-private-key-authentication)
* [L1 Header](#l1-header)
* [Signing Example](#signing-example)
* [L2: API Key Authentication](#l2%3A-api-key-authentication)
* [L2 Header](#l2-header)
* [API Key Operations](#api-key-operations)
* [Create API Key](#create-api-key)
* [Derive API Key](#derive-api-key)
* [Get API Keys](#get-api-keys)
* [Delete API Key](#delete-api-key)
* [Access Status](#access-status)
* [Get Closed Only Mode Status](#get-closed-only-mode-status)

Central Limit Order Book

Authentication
==============

There are two levels of authentication to be considered when using Polymarket’s CLOB.  
All signing can be handled directly by the client libraries.

This is information for advanced users who are NOT using our [Python](https://github.com/Polymarket/py-clob-client) or [Typescript](https://github.com/Polymarket/clob-client) Clients. Our provided clients handle signing and authentication for you.

[​](#l1%3A-private-key-authentication) L1: Private Key Authentication
---------------------------------------------------------------------

The highest level of authentication is via an account’s Polygon private key.  
The private key remains in control of a user’s funds and all trading is non-custodial.  
The operator **never** has control over users’ funds.
Private key authentication is required for:

* Placing an order (for signing the order)
* Creating or revoking API keys

### [​](#l1-header) L1 Header

| Header | Required? | Description |
| --- | --- | --- |
| `POLY_ADDRESS` | yes | Polygon address |
| `POLY_SIGNATURE` | yes | CLOB EIP 712 signature |
| `POLY_TIMESTAMP` | yes | Current UNIX timestamp |
| `POLY_NONCE` | yes | Nonce. Default 0 |

The `POLY_SIGNATURE` is generated by signing the following EIP-712 struct.
Implementations exist in:

* [Typescript](https://github.com/Polymarket/clob-client/blob/main/src/signing/eip712.ts)
* [Python](https://github.com/Polymarket/py-clob-client/blob/main/py_clob_client/signing/eip712.py)

### [​](#signing-example) Signing Example

Python

Typescript

Copy

Ask AI

```
domain = {
    "name": "ClobAuthDomain",
    "version": "1",
    "chainId": chainId,  # Polygon Chain ID 137
}

types = {
    "ClobAuth": [
        {"name": "address", "type": "address"},
        {"name": "timestamp", "type": "string"},
        {"name": "nonce", "type": "uint256"},
        {"name": "message", "type": "string"},
    ]
}

value = {
    "address": signingAddress,  # The signing address
    "timestamp": ts,            # The CLOB API server timestamp
    "nonce": nonce,             # The nonce used
    "message": "This message attests that I control the given wallet",
}

sig = await signer._signTypedData(domain, types, value)
```

---

[​](#l2%3A-api-key-authentication) L2: API Key Authentication
-------------------------------------------------------------

The next level of authentication consists of the API key, secret, and passphrase.  
These are used solely to authenticate API requests made to Polymarket’s CLOB, such as posting/canceling orders or retrieving an account’s orders and fills.
When a user on-boards via:

Copy

Ask AI

```
POST /auth/api-key
```

the server uses the signature as a seed to deterministically generate credentials.  
An API credential includes:

* `key`: UUID identifying the credentials
* `secret`: Secret string used to generate HMACs (not sent with requests)
* `passphrase`: Secret string sent with each request, used to encrypt/decrypt the secret (never stored)

All private endpoints require an API key signature (`L2 Header`).

### [​](#l2-header) L2 Header

| Header | Required? | Description |
| --- | --- | --- |
| `POLY_ADDRESS` | yes | Polygon address |
| `POLY_SIGNATURE` | yes | HMAC signature for request |
| `POLY_TIMESTAMP` | yes | Current UNIX timestamp |
| `POLY_API_KEY` | yes | Polymarket API key |
| `POLY_PASSPHRASE` | yes | Polymarket API key passphrase |

---

[​](#api-key-operations) API Key Operations
===========================================

[​](#create-api-key) Create API Key
-----------------------------------

This endpoint requires an **L1 Header**.

Create new API key credentials for a user.
**HTTP Request:**

Copy

Ask AI

```
POST {clob-endpoint}/auth/api-key
```

---

[​](#derive-api-key) Derive API Key
-----------------------------------

This endpoint requires an **L1 Header**.

Derive an existing API key for an address and nonce.
**HTTP Request:**

Copy

Ask AI

```
GET {clob-endpoint}/auth/derive-api-key
```

---

[​](#get-api-keys) Get API Keys
-------------------------------

This endpoint requires an **L2 Header**.

Retrieve all API keys associated with a Polygon address.
**HTTP Request:**

Copy

Ask AI

```
GET {clob-endpoint}/auth/api-keys
```

---

[​](#delete-api-key) Delete API Key
-----------------------------------

This endpoint requires an **L2 Header**.

Delete an API key used to authenticate a request.
**HTTP Request:**

Copy

Ask AI

```
DELETE {clob-endpoint}/auth/api-key
```

---

[​](#access-status) Access Status
---------------------------------

Check the value of `cert_required` by signer address.
**HTTP Request:**

Copy

Ask AI

```
GET {clob-endpoint}/auth/access-status
```

---

[​](#get-closed-only-mode-status) Get Closed Only Mode Status
-------------------------------------------------------------

This endpoint requires an **L2 Header**.

Retrieve the closed-only mode flag status.
**HTTP Request:**

Copy

Ask AI

```
GET {clob-endpoint}/auth/ban-status/closed-only
```

[Clients](/developers/CLOB/clients)[Get order book summary](/api-reference/orderbook/get-order-book-summary)

⌘I

[github](https://github.com/polymarket)

[Powered by Mintlify](https://www.mintlify.com?utm_campaign=poweredBy&utm_medium=referral&utm_source=polymarket-292d1b1b)