---
title: "Tickchaos"
permalink: /projects/tickchaos/
status: "Личный проект, Июль 2026 – настоящее время"
link: https://github.com/mirotvoretts/tickchaos
---

Protocol-aware UDP-прокси для тестирования устойчивости сетевых сервисов к деградации сети.

Потери пакетов, jitter, reorder: feed handler подключается к прокси вместо биржи, его код не меняется, меняются только пакеты. Работает с NASDAQ ITCH / MoldUDP64 на реальных UDP-сокетах.

* Разработал детерминированный движок инъекции сбоев на seeded PRNG (потери, дублирование, reorder, jitter, rate limiting): любой прогон воспроизводим бит-в-бит по seed.
* Спроектировал zero-copy hot path без аллокаций и локов, с бюджетом overhead < 50 мкс p99 под контролем Criterion-бенчей.
* Реализовал protocol-aware инъекцию сбоев: дроп конкретных sequence numbers MoldUDP64 для проверки gap recovery клиента без изменения его кода.
* Без unsafe-кода, сценарии в TOML и опциональный HTTP control plane для горячей перезагрузки и метрик.

**Технологии:** Rust, Tokio, UDP, proptest, Criterion, GitHub Actions
