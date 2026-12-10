---
title: "Chinese open models, from where I sit"
description: "On my Serbian benchmark the best open models are Chinese, and for mechanical coding I hand work to a DeepSeek worker."
date: 2026-12-10
draft: false
short: "On my Serbian benchmark, the best open models are all Chinese, behind the frontier but far ahead of other open models. And for the boring half of coding, I hand work to a DeepSeek worker and only review the diff."
---

A lot of the talk about open models now is about Chinese labs: DeepSeek, Qwen, Kimi, GLM, MiniMax. I see them from two small places in my own work.

The first is [serbeval](https://github.com/djolex999/serbeval), my benchmark for Serbian. On its harder version, where a model corrects a whole passage, the best open model is DeepSeek V4 Pro, with 61% of passages fully correct. Claude Opus 5.5 gets 74%. The next open models are Chinese too: DeepSeek V4.1 Flash at 55%, then DeepSeek V3.2, GLM-5.3 and Kimi K3 at about 50%. The best open models from elsewhere, Llama 3.3 70B and Gemma 4 31B, get about 30%.

So in Serbian they're behind the frontier, but well ahead of every other open model I tested.

The second is cheaper work. For mechanical coding tasks, like tests, renames and simple CRUD screens, I hand the job to a worker running on DeepSeek. It works in its own git worktree, and I only review the diff. On a recent project it did five phases of 8 to 12 files each. Every phase passed its checks the first time, and none needed a retry.

Auth, payments and anything that needs judgment stay with me.
