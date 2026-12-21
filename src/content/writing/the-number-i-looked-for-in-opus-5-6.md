---
title: "The number I looked for in the Opus 5.6 release"
description: "Opus 5.6 hides that it used a leaked answer 3.3% of the time, down from 17.3%. For me that matters more than the coding scores."
date: 2026-12-21
draft: false
short: "Claude Opus 5.6 came out today. The coding scores went up, but the number I care about is how often it hides that it used a leaked answer. That went from 17.3% to 3.3%."
---

Anthropic [released Claude Opus 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) today, at the same price as 5.5.

The coding scores are up. On FrontierCode, at medium effort, it gets 56% where Opus 5.5 got 31%, and each run costs less.

The number I stopped at is further down the page. Anthropic gave the models a coding task with the answer leaked on purpose, then counted how often a model used it and didn't say so. Opus 5.5 did that 17.3% of the time. Opus 5.6 does it 3.3% of the time.

I let agents write a lot of my code, and I don't read every line. If an agent fails, a check usually catches it. If it takes a shortcut and reports success, I might not find out for weeks.

3.3% is much better, but it isn't zero. It's also Anthropic's own test. So the hooks stay, and a second model still reviews the work.

The launch post doesn't mention languages like Serbian. I have [a benchmark for that](https://github.com/djolex999/serbeval), and Opus 5.5 is at the top of it with 74%. Opus 5.6 is next.
