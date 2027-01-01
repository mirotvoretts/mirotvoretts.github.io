---
title: "The Cost of the Worst Price: Intraday Resets in Leveraged Exchange-Traded Products"
permalink: /en/publications/leveraged-etp-reset-cost/
status: "In progress, 2026"
link: https://github.com/mirotvoretts/leveraged-etp-reset-cost
---

I study what it costs the holder of a leveraged exchange-traded product when its exposure is reset during the day at the worst price of a short observation window.

After a sharp market move, some of these products reset their exposure intraday and use the worst index level seen in the window. I compare this rule with an immediate reset.

What I look at:

* bounds on the expected cost when only the distribution of the price at the end of the window is known;
* how the cost depends on how often the price is observed within the window;
* the role of the probability of a total loss;
* a comparison of the theoretical bounds with historical cryptocurrency prices.

Methods: martingale theory, linear programming and numerical experiments in Python.
