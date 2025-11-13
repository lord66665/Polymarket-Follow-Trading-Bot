# WSS Overview - Polymarket Documentation

[Skip to main content](#content-area)

[Polymarket Documentation home page![light logo](https://mintcdn.com/polymarket-292d1b1b/YUHnSq4JdekVofRY/logo/logo-light.svg?fit=max&auto=format&n=YUHnSq4JdekVofRY&q=85&s=a5d3469d0a3a79a41f8d2c92c526ac1a)![dark logo](https://mintcdn.com/polymarket-292d1b1b/YUHnSq4JdekVofRY/logo/logo-dark.svg?fit=max&auto=format&n=YUHnSq4JdekVofRY&q=85&s=4ef5b023ddd4145812e02d98c48e33b6)](/)

Search...

⌘K

* [Main Site](https://polymarket.com)
* [Main Site](https://polymarket.com)

Search...

Navigation

Websocket

WSS Overview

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
* [Subscription](#subscription)

Websocket

WSS Overview
============

Overview and general information about the Polymarket Websocket

[​](#overview) Overview
-----------------------

The Polymarket CLOB API provides websocket (wss) channels through which clients can get pushed updates. These endpoints allow clients to maintain almost real-time views of their orders, their trades and markets in general. There are two available channels `user` and `market`.

[​](#subscription) Subscription
-------------------------------

To subscribe send a message including the following authentication and intent information upon opening the connection.

| Field | Type | Description |
| --- | --- | --- |
| auth | Auth | see next page for auth information |
| markets | string[] | array of markets (condition IDs) to receive events for (for `user` channel) |
| assets\_ids | string[] | array of asset ids (token IDs) to receive events for (for `market` channel) |
| type | string | id of channel to subscribe to (USER or MARKET) |

Where the `auth` field is of type `Auth` which has the form described in the WSS Authentication section below.

[Get Trades](/developers/CLOB/trades/trades)[WSS Quickstart](/quickstart/websocket/WSS-Quickstart)

⌘I

[github](https://github.com/polymarket)

[Powered by Mintlify](https://www.mintlify.com?utm_campaign=poweredBy&utm_medium=referral&utm_source=polymarket-292d1b1b)