# Your First Order - Polymarket Documentation

[Skip to main content](#content-area)

[Polymarket Documentation home page![light logo](https://mintcdn.com/polymarket-292d1b1b/YUHnSq4JdekVofRY/logo/logo-light.svg?fit=max&auto=format&n=YUHnSq4JdekVofRY&q=85&s=a5d3469d0a3a79a41f8d2c92c526ac1a)![dark logo](https://mintcdn.com/polymarket-292d1b1b/YUHnSq4JdekVofRY/logo/logo-dark.svg?fit=max&auto=format&n=YUHnSq4JdekVofRY&q=85&s=4ef5b023ddd4145812e02d98c48e33b6)](/)

Search...

⌘K

* [Main Site](https://polymarket.com)
* [Main Site](https://polymarket.com)

Search...

Navigation

Developer Quickstart

Your First Order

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

* [In addition to detailed comments in the code snippet, here are some more tips to help you get started.](#in-addition-to-detailed-comments-in-the-code-snippet%2C-here-are-some-more-tips-to-help-you-get-started)

Developer Quickstart

Your First Order
================

Placing your first order using one of our two Clients is relatively straightforward.
For Python: `pip install py-clob-client`.
For Typescript: `npm install polymarket/clob-client` & `npm install ethers`.
After installing one of those you will be able to run the below code. Take the time to fill in the constants at the top and ensure you’re using the proper signature type based on your login method.

Many additional examples for the Typescript and Python clients are available [here(TS)](https://github.com/Polymarket/clob-client/tree/main/examples) and [here(Python)](https://github.com/Polymarket/py-clob-client/tree/main/examples) .

Python First Trade

Typescript First Trade

Copy

Ask AI

```
from py_clob_client.client import ClobClient
from py_clob_client.clob_types import OrderArgs, OrderType
from py_clob_client.order_builder.constants import BUY

host: str = "https://clob.polymarket.com"
key: str = "" #This is your Private Key. Export from https://reveal.magic.link/polymarket or from your Web3 Extension
chain_id: int = 137 #No need to adjust this
POLYMARKET_PROXY_ADDRESS: str = '' #This is the address listed below your profile picture when using the Polymarket site.

#Select from the following 3 initialization options to match your login method, and remove any unused lines so only one client is initialized.


### Initialization of a client using a Polymarket Proxy associated with an Email/Magic account. If you login with your email use this example.
client = ClobClient(host, key=key, chain_id=chain_id, signature_type=1, funder=POLYMARKET_PROXY_ADDRESS)

### Initialization of a client using a Polymarket Proxy associated with a Browser Wallet(Metamask, Coinbase Wallet, etc)
client = ClobClient(host, key=key, chain_id=chain_id, signature_type=2, funder=POLYMARKET_PROXY_ADDRESS)

### Initialization of a client that trades directly from an EOA. (If you don't know what this means, you're not using it)
client = ClobClient(host, key=key, chain_id=chain_id)

## Create and sign a limit order buying 5 tokens for 0.010c each
#Refer to the API documentation to locate a tokenID: https://docs.polymarket.com/developers/gamma-markets-api/fetch-markets-guide

client.set_api_creds(client.create_or_derive_api_creds()) 

order_args = OrderArgs(
    price=0.01,
    size=5.0,
    side=BUY,
    token_id="", #Token ID you want to purchase goes here. Example token: 114304586861386186441621124384163963092522056897081085884483958561365015034812 ( Xi Jinping out in 2025, YES side )
)
signed_order = client.create_order(order_args)

## GTC(Good-Till-Cancelled) Order
resp = client.post_order(signed_order, OrderType.GTC)
print(resp)
```

See all 38 lines

#### [​](#in-addition-to-detailed-comments-in-the-code-snippet%2C-here-are-some-more-tips-to-help-you-get-started) In addition to detailed comments in the code snippet, here are some more tips to help you get started.

* See the Python example for details on the proper way to initialize a Py-Clob-Client depending on your wallet type. Three exhaustive examples are given. If using a MetaMask wallet or EOA please see the resources [here](https://github.com/Polymarket/py-clob-client?tab=readme-ov-file), for instructions on setting allowances.
* When buying into a market you purchase a “Token” that token represents either a Yes or No outcome of the event. To easily get required token pairs for a given event we have provided an interactive endpoint [here](/developers/gamma-markets-api/get-markets).
* Common pitfalls:
  + Negrisk Markets require an additional flag in the OrderArgs `negrisk=False`
  + `invalid signature` error, likely due to one of the following.
    - Incorrect Funder and or Private Key
    - Incorrect NegRisk flag in your order arguments
  + `not enough balance / allowance`.
    - Not enough USDC to perform the trade. See the formula at the bottom of [this](/developers/CLOB/orders/orders) page for details.
    - If using Metamask / WEB3 wallet go [here](https://github.com/Polymarket/py-clob-client?tab=readme-ov-file), for instructions on setting allowances.

[Developer Quickstart](/quickstart/introduction/main)[Glossary](/quickstart/introduction/definitions)

⌘I

[github](https://github.com/polymarket)

[Powered by Mintlify](https://www.mintlify.com?utm_campaign=poweredBy&utm_medium=referral&utm_source=polymarket-292d1b1b)