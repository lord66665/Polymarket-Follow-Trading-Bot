# Builder Profile & Keys - Polymarket Documentation

[Skip to main content](#content-area)

[Polymarket Documentation home page![light logo](https://mintcdn.com/polymarket-292d1b1b/YUHnSq4JdekVofRY/logo/logo-light.svg?fit=max&auto=format&n=YUHnSq4JdekVofRY&q=85&s=a5d3469d0a3a79a41f8d2c92c526ac1a)![dark logo](https://mintcdn.com/polymarket-292d1b1b/YUHnSq4JdekVofRY/logo/logo-dark.svg?fit=max&auto=format&n=YUHnSq4JdekVofRY&q=85&s=4ef5b023ddd4145812e02d98c48e33b6)](/)

Search...

⌘K

* [Main Site](https://polymarket.com)
* [Main Site](https://polymarket.com)

Search...

Navigation

Polymarket Builders Program

Builder Profile & Keys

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

* [Accessing Your Builder Profile](#accessing-your-builder-profile)
* [Builder Profile Settings](#builder-profile-settings)
* [Customize Your Builder Identity](#customize-your-builder-identity)
* [View Your Builder Information](#view-your-builder-information)
* [Obtaining Builder API Keys](#obtaining-builder-api-keys)
* [Creating API Keys](#creating-api-keys)
* [Managing API Keys](#managing-api-keys)
* [Using Your Builder Credentials](#using-your-builder-credentials)
* [Next Steps](#next-steps)

Polymarket Builders Program

Builder Profile & Keys
======================

Learn how to access your builder profile and obtain API credentials

[​](#accessing-your-builder-profile) Accessing Your Builder Profile
-------------------------------------------------------------------

You can access your builder profile settings in your [Polymarket Profile](https://polymarket.com/settings?tab=builder) when signed in.
You can also navigate to your builder profile by:

1. Clicking your profile image in the top right corner
2. Selecting “Builders” from the dropdown menu

[​](#builder-profile-settings) Builder Profile Settings
-------------------------------------------------------

![Builder Settings Page](https://mintcdn.com/polymarket-292d1b1b/Quu9lXyXHL-5rjVX/images/builder-profile-image.png?fit=max&auto=format&n=Quu9lXyXHL-5rjVX&q=85&s=67176050b411016e3bfea47bc6fd8fbb)
In your builder profile settings, you can:

### [​](#customize-your-builder-identity) Customize Your Builder Identity

* **Profile Picture**: Upload a custom image that will represent you on the [Builder Leaderboard](https://builders.polymarket.com/)
* **Builder Name**: Set or update the name that will be displayed publicly on the leaderboard

Your builder profile and stats will be visible to the community on the [Builder Leaderboard](https://builders.polymarket.com/), where builders compete for grants based on their trading volume.

### [​](#view-your-builder-information) View Your Builder Information

* **Builder Address**: Your unique builder address used to identify your account
* **Creation Date**: When your builder account was created

[​](#obtaining-builder-api-keys) Obtaining Builder API Keys
-----------------------------------------------------------

Builder API keys are required to attribute customer orders to your builder account. These credentials allow you to sign orders and add authentication headers to CLOB requests.

### [​](#creating-api-keys) Creating API Keys

In the **Builder Keys** section of your profile, you can:

1. View your existing API keys with their creation dates and status
2. Click **”+ Create New”** to generate a new API key

Each API key includes:

* `apiKey`: Your builder API key identifier
* `secret`: Secret key for signing requests
* `passphrase`: Additional authentication passphrase

**Security Notice**: Your Builder API keys must be kept secure and never exposed in client-side code. Store them as environment variables and use remote signing when possible.

### [​](#managing-api-keys) Managing API Keys

* **Multiple Keys**: You can create multiple API keys for different environments (development, production, etc.)
* **Active Status**: Keys show an “ACTIVE” status when they’re operational

[​](#using-your-builder-credentials) Using Your Builder Credentials
-------------------------------------------------------------------

Once you have your API keys, you can use them to attribute orders to your builder account. See the [Order Attribution](/developers/builders/order-attribution) guide for detailed implementation instructions.

[​](#next-steps) Next Steps
---------------------------

* Learn about [Order Attribution](/developers/builders/order-attribution) to start attributing customer orders
* Set up a [Builder Signing Server](/developers/builders/builder-signing-server) for secure remote signing
* Check your stats on the [Builder Leaderboard](https://builders.polymarket.com/)

[Builder Program Introduction](/developers/builders/builder-intro)[Order Attribution](/developers/builders/order-attribution)

⌘I

[github](https://github.com/polymarket)

[Powered by Mintlify](https://www.mintlify.com?utm_campaign=poweredBy&utm_medium=referral&utm_source=polymarket-292d1b1b)