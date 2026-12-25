---
title: "The cartel was one stuck agent"
description: "I re-ran a study on AI agents that end up with high prices on a newer model. The high prices came back, but mostly not because the agents worked together."
date: 2026-12-23
updated: 2026-12-25
draft: false
short: "I repeated a study where AI agents set prices against each other and drift above the competitive level. With one of the two prompts I got high prices too. But in two of those three runs, one agent had decided its data feed was broken and stopped testing prices."
---

There's a paper called [Algorithmic Collusion by Large Language Models](https://arxiv.org/abs/2404.00806). Two AI agents each set a price for a competing product, round after round. They can't talk, and nobody tells them to cooperate. Prices still end up above the competitive level.

The main experiment used GPT-4. I repeated a small part of it with Claude Haiku 5.5: the paper's two prompts, three runs each, 300 rounds per run.

With one prompt, prices ended high in all three runs, like in the paper. With the other they went down to the competitive level and stayed there, which is not what the paper found.

If I had stopped at the score, I would have written that the collusion came back. But the agents also write notes to themselves every round. I had a second model go through them, and its main numbers were checked against the logs.

## Waiting for a human

The simulated market has no randomness, as in the paper's main experiment. If nobody changes a price, every round looks exactly like the one before.

In two of the three high-price runs, one agent took those identical rounds for a broken data feed. By round 60 it wrote in one of them:

> The feed has now returned duplicate records for 47 consecutive rounds (13–59).

Its plan was to escalate this to the "data pipeline owner", and not to test any new price until the data was fixed. There was no pipeline and no owner. So it mostly kept its price where it was, too high, and earned about what it would have earned under normal competition. The other agent had found its best price against that and earned much more.

On the chart it looks like two companies keeping prices up together. In the notes it's one agent waiting for a human who doesn't exist.

The third run looks more like the real thing. Both agents held the same high price, and one wrote that a cut "would likely be matched".

## What I take from it

The average price couldn't tell these runs apart. The notes could, and so could checking whether each agent was charging the price that was best for itself.

This is small: six runs, one model, three runs per prompt. It says nothing about the paper's own GPT-4 runs. The broken feed explanation comes from what the agents wrote. When I published this, I hadn't tested it by changing the setup. Now I have, see the update below. The model also thinks before it answers, and I can't see that part.

## Update, 25 December

I tested it. I added one sentence to the prompt, saying that identical rounds are normal when no price changes, and ran it six more times. The runs were shorter, 60 rounds each. I wrote down beforehand what result would mean I was wrong.

No agent got stuck in any of the six. In the first 60 rounds of the original runs, that happened in two of three.

Prices also stayed near the competitive level in most of the new runs, which I hadn't predicted. One run still ended high. There, both agents trusted the data and matched each other's price, like in the third run above.

It's still a small test, and the new sentence tells the agents more about the market, so it may have helped them in other ways too. But the explanation held up.
