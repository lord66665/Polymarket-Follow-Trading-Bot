# Builder Program Introduction - Polymarket Documentation

[Skip to main content](#content-area)

[Polymarket Documentation home page![light logo](https://mintcdn.com/polymarket-292d1b1b/YUHnSq4JdekVofRY/logo/logo-light.svg?fit=max&auto=format&n=YUHnSq4JdekVofRY&q=85&s=a5d3469d0a3a79a41f8d2c92c526ac1a)![dark logo](https://mintcdn.com/polymarket-292d1b1b/YUHnSq4JdekVofRY/logo/logo-dark.svg?fit=max&auto=format&n=YUHnSq4JdekVofRY&q=85&s=4ef5b023ddd4145812e02d98c48e33b6)](/)

Search...

⌘K

* [Main Site](https://polymarket.com)
* [Main Site](https://polymarket.com)

Search...

Navigation

Polymarket Builders Program

Builder Program Introduction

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

* [What is a Builder?](#what-is-a-builder%3F)
* [Builder Program Benefits](#builder-program-benefits)
* [1. Polygon Relayer Access](#1-polygon-relayer-access)
* [2. Trading Attribution](#2-trading-attribution)
* [Getting Started](#getting-started)
* [Client Libraries](#client-libraries)

Polymarket Builders Program

Builder Program Introduction
============================

Learn about Polymarket’s Builder Program and how to integrate your platform

[​](#what-is-a-builder%3F) What is a Builder?
---------------------------------------------

In the context of Polymarket, a “builder” refers to a person, group, or organization that routes orders from their customers to Polymarket. For example, if you’ve created a unique front end that allows your users to place trades on Polymarket via your system, then this guide is for you.

[​](#builder-program-benefits) Builder Program Benefits
-------------------------------------------------------

The Builders Program currently provides two main benefits:

### [​](#1-polygon-relayer-access) 1. Polygon Relayer Access

We expose our Polygon relayer to builders, allowing you to route on-chain transactions through our infrastructure. This means:

* **Polymarket pays for gas fees** on your behalf (when using our Safe Wallets)
* You can deploy *Safe Wallets* for your users and customers

### [​](#2-trading-attribution) 2. Trading Attribution

When posting orders to our CLOB exchange, you can add custom headers that identify you as a builder. This enables Polymarket to clearly attribute orders coming from your platform.
High volume builders will be showcased in our upcoming *Builder Leaderboard* allowing Builders to compete for grants from Polymarket.

[​](#getting-started) Getting Started
-------------------------------------

Explore the following guides to integrate with the Builders Program:

* [Builder Keys](/developers/builders/builder-profile) - Learn how to generate your Builder Keys and manage your builder profile
* [Order Attribution](/developers/builders/order-attribution) - Learn how to attribute customer orders to your builder account
* [Relayer Client](/developers/builders/relayer-client) - Use the Polygon relayer for gasless transactions and Safe wallet deployment (available in TypeScript and Python)
* [Builder Signing Server](/developers/builders/builder-signing-server) - Set up a secure server for remote signing of builder headers

[​](#client-libraries) Client Libraries
---------------------------------------

The Builders Program provides official client libraries in multiple languages:

* **TypeScript**: [@polymarket/builder-relayer-client](https://github.com/Polymarket/builder-relayer-client)
* **Python**: [py-builder-relayer-client](https://github.com/Polymarket/py-builder-relayer-client)

[Endpoints](/developers/CLOB/endpoints)[Builder Profile & Keys](/developers/builders/builder-profile)

⌘I

[github](https://github.com/polymarket)

[Powered by Mintlify](https://www.mintlify.com?utm_campaign=poweredBy&utm_medium=referral&utm_source=polymarket-292d1b1b)