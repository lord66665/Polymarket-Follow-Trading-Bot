# Cancel Orders(s) - Polymarket Documentation

[Skip to main content](#content-area)

[Polymarket Documentation home page![light logo](https://mintcdn.com/polymarket-292d1b1b/YUHnSq4JdekVofRY/logo/logo-light.svg?fit=max&auto=format&n=YUHnSq4JdekVofRY&q=85&s=a5d3469d0a3a79a41f8d2c92c526ac1a)![dark logo](https://mintcdn.com/polymarket-292d1b1b/YUHnSq4JdekVofRY/logo/logo-dark.svg?fit=max&auto=format&n=YUHnSq4JdekVofRY&q=85&s=4ef5b023ddd4145812e02d98c48e33b6)](/)

Search...

⌘K

* [Main Site](https://polymarket.com)
* [Main Site](https://polymarket.com)

Search...

Navigation

Order Manipulation

Cancel Orders(s)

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

* [Cancel an single Order](#cancel-an-single-order)
* [Request Payload Parameters](#request-payload-parameters)
* [Response Format](#response-format)
* [Cancel Multiple Orders](#cancel-multiple-orders)
* [Request Payload Parameters](#request-payload-parameters-2)
* [Response Format](#response-format-2)
* [Cancel ALL Orders](#cancel-all-orders)
* [Response Format](#response-format-3)
* [Cancel orders from market](#cancel-orders-from-market)
* [Request Payload Parameters](#request-payload-parameters-3)
* [Response Format](#response-format-4)

Order Manipulation

Cancel Orders(s)
================

Multiple endpoints to cancel a single order, multiple orders, all orders or all orders from a single market.

[​](#cancel-an-single-order) Cancel an single Order
===================================================

This endpoint requires a L2 Header.

Cancel an order.
**HTTP REQUEST**
`DELETE /<clob-endpoint>/order`

### [​](#request-payload-parameters) Request Payload Parameters

| Name | Required | Type | Description |
| --- | --- | --- | --- |
| orderID | yes | string | ID of order to cancel |

### [​](#response-format) Response Format

| Name | Type | Description |
| --- | --- | --- |
| canceled | string[] | list of canceled orders |
| not\_canceled | a order id -> reason map that explains why that order couldn’t be canceled |  |

Python

Typescript

Copy

Ask AI

```
resp = client.cancel(order_id="0x38a73eed1e6d177545e9ab027abddfb7e08dbe975fa777123b1752d203d6ac88")
print(resp)
```

[​](#cancel-multiple-orders) Cancel Multiple Orders
===================================================

This endpoint requires a L2 Header.

**HTTP REQUEST**
`DELETE /<clob-endpoint>/orders`

### [​](#request-payload-parameters-2) Request Payload Parameters

| Name | Required | Type | Description |
| --- | --- | --- | --- |
| null | yes | string[] | IDs of the orders to cancel |

### [​](#response-format-2) Response Format

| Name | Type | Description |
| --- | --- | --- |
| canceled | string[] | list of canceled orders |
| not\_canceled | a order id -> reason map that explains why that order couldn’t be canceled |  |

Python

Typescript

Copy

Ask AI

```
resp = client.cancel_orders(["0x38a73eed1e6d177545e9ab027abddfb7e08dbe975fa777123b1752d203d6ac88", "0xaaaa..."])
print(resp)
```

[​](#cancel-all-orders) Cancel ALL Orders
=========================================

This endpoint requires a L2 Header.

Cancel all open orders posted by a user.
**HTTP REQUEST**
`DELETE /<clob-endpoint>/cancel-all`

### [​](#response-format-3) Response Format

| Name | Type | Description |
| --- | --- | --- |
| canceled | string[] | list of canceled orders |
| not\_canceled | a order id -> reason map that explains why that order couldn’t be canceled |  |

Python

Typescript

Copy

Ask AI

```
resp = client.cancel_all()
print(resp)
print("Done!")
```

[​](#cancel-orders-from-market) Cancel orders from market
=========================================================

This endpoint requires a L2 Header.

Cancel orders from market.
**HTTP REQUEST**
`DELETE /<clob-endpoint>/cancel-market-orders`

### [​](#request-payload-parameters-3) Request Payload Parameters

| Name | Required | Type | Description |
| --- | --- | --- | --- |
| market | no | string | condition id of the market |
| asset\_id | no | string | id of the asset/token |

### [​](#response-format-4) Response Format

| Name | Type | Description |
| --- | --- | --- |
| canceled | string[] | list of canceled orders |
| not\_canceled | a order id -> reason map that explains why that order couldn’t be canceled |  |

Python

Typescript

Copy

Ask AI

```
resp = client.cancel_market_orders(market="0xbd31dc8a20211944f6b70f31557f1001557b59905b7738480ca09bd4532f84af", asset_id="52114319501245915516055106046884209969926127482827954674443846427813813222426")
print(resp)
```

[Check Order Reward Scoring](/developers/CLOB/orders/check-scoring)[Onchain Order Info](/developers/CLOB/orders/onchain-order-info)

⌘I

[github](https://github.com/polymarket)

[Powered by Mintlify](https://www.mintlify.com?utm_campaign=poweredBy&utm_medium=referral&utm_source=polymarket-292d1b1b)