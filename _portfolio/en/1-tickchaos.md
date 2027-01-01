---
title: "Tickchaos"
permalink: /en/projects/tickchaos/
status: "Personal project, Jul 2026 – Present"
link: https://github.com/mirotvoretts/tickchaos
---

A protocol-aware UDP chaos proxy for market data feeds.

Point a feed handler at the proxy instead of the exchange: the code stays the same, the packets do not. Tickchaos tests how NASDAQ ITCH / MoldUDP64 consumers survive real network degradation over real UDP sockets.

* Deterministic fault-injection engine for loss, duplication, reordering, jitter and rate limiting, driven by a seeded PRNG so every run reproduces bit-for-bit from its seed.
* Zero-copy hot path with no allocations, logging or locks: atomic metrics, pooled buffers and bytes keep p99 overhead under 50 µs, verified with Criterion benchmarks.
* Protocol-aware injection drops specific MoldUDP64 sequence numbers to exercise gap-recovery logic without touching the client.
* No unsafe code, TOML scenarios and an optional HTTP control plane for live reloads and metrics.

**Technologies:** Rust, Tokio, UDP, proptest, Criterion, GitHub Actions
