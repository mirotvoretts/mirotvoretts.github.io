---
title: "Gettbot"
permalink: /en/projects/gettbot/
status: "UBC.ONE"
link: https://gettbot.io/
link_label: Project website
---

An automated trading platform for crypto spot markets.

Gettbot, a product of UBC.ONE, runs around-the-clock trading bots on Binance and OKX, each dedicated to a single pair. I am one of the engineers on the team, moving the legacy trading terminal onto a new architecture and owning much of its trading mathematics.

* Rewriting the legacy terminal into a modular ASP.NET Core application with request handlers on MediatR and persistence through EF Core and PostgreSQL.
* Designing the mathematics behind strategies: position sizing, averaging rules and exit conditions.
* Fixed a critical flaw where a bot kept buying an asset without limit as its price fell, by introducing stop-loss protection into the strategy.
* Tracking down and correcting defects in order handling and strategy state inherited from the legacy code.

**Technologies:** C# 14, .NET 10, ASP.NET Core MVC, MediatR, EF Core, PostgreSQL, Docker
