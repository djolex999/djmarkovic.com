---
title: "I tested the feature before building it, and it failed"
description: "I wanted vir to hand agents the right notes by itself. A test on 60 real messages said no, so I didn't build it."
date: 2026-12-27
draft: false
short: "Agents almost never opened the memory tool I built for them, so I wanted to hand them the right notes automatically. I tested the idea on 60 real messages first. It failed, so I didn't build it, and that was a relief."
---

I built [vir](https://github.com/djolex999/vir) so coding agents could look up notes from my past sessions. In December they did that in 3 of 174 sessions.

So I had an idea. When I send my first message, vir picks a few notes that fit and gives them to the agent by itself.

The hard part is staying quiet. Most of the time no note fits, and a wrong one is worse than nothing.

So before building it I tried it on 60 of my real messages. For 14 of them there was a useful note, for the other 46 there wasn't.

Search scores couldn't tell the difference. A useful note scored higher than a useless one 58% of the time, and a coin flip gets you 50%.

Then I tried a small model as the judge. It found the useful note in 10 of the 14. But it also spoke up on 13 of the 46 where it should have said nothing. I had set the limit at 4 before the run.

So I didn't build it. I had approved the idea that same day, and honestly it was a relief.

It's a small test, and an AI model decided which notes were useful, so I wouldn't trust the exact numbers too much. But 13 is a long way from 4.

[The whole design](https://github.com/djolex999/vir/blob/main/docs/superpowers/specs/2026-12-22-vir-memory-hook-design.md) is in the repo, with the failed result on top.
