---
title: "Transaction Costs and Order Execution Constraints in Backtests of Algorithmic Strategies"
permalink: /en/publications/grid-execution-backtesting/
status: "In progress, HSE University, Saint Petersburg, 2026"
link: https://github.com/mirotvoretts/grid-execution-backtesting
---

I study how a backtester's assumptions about limit order execution affect the evaluation of a grid trading strategy and the choice of its parameters.

A historical trade at the order's price does not mean the order would have been filled: there may have been a queue ahead of it, or too little opposing volume. A simplified backtester does not see this and can overstate the number of fills.

What I look at:

* a simple touch-based fill model compared with an event-driven model that accounts for queue position and partial fills;
* the effect of exchange fees on net returns under different execution models;
* the conditions under which the choice of model changes the choice of grid step;
* how sensitive the conclusions are to the way cancellations are distributed within the queue.

Data: trade and order book history for the BTC-USDT spot market on OKX. Supervisor: A. G. Toropov.
