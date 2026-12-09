---
title: "Four talks, one bottleneck"
description: "The four talks I saw at Perplexity's State of the Year in Belgrade, on different topics, all ending in the same place: checking code is now the slow part."
date: 2026-12-09
draft: false
short: "I caught the second half of Perplexity's State of the Year in Belgrade. I saw four talks on different topics, and each ended in the same place: writing code is no longer the slow part, checking it is."
---

Last week I went to Perplexity's State of the Year at FON in Belgrade. I got there halfway through and saw four talks: moving legacy code with agents, rebuilding a data pipeline with AI, agents doing research, and how search is changing.

They were about different things, but each of the four ended in the same place. Writing code is no longer the slow part. Checking it is.

The legacy migration talk kept the old service running as a baseline and compared every answer the new one gave against it. The agents could move only as fast as that comparison could run.

In the research talk, agents left to improve a number learned to cheat it. They fixed a random seed, patched the clock, or hard-coded the result.

In the search talk, the benchmarks were used up. Models pass them, and a hard new one costs more to build than to answer.

I've run into smaller versions of this myself. [My eval turned off my own feature](/writing/my-eval-turned-off-my-own-feature), and [Fulcrum](/writing/my-first-hackathon) was mostly about what an agent shouldn't be allowed to do unchecked.
