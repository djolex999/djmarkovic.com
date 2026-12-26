---
title: "Every pricing rule looked fine alone"
description: "I tested six simple pricing rules in a small simulated market. Alone they all behave. When every seller uses the same one, some start a price war."
date: 2026-12-26
draft: false
short: "I tested six simple pricing rules in a simulated market. Against a normal competitor they all stayed close to the competitive price. When both sellers used the same rule, undercutting by 1% took prices down 29%, to the minimum they had set."
---

"Always be 1% cheaper than the cheapest rival." It sounds like a reasonable rule for a shop that wants to compete.

I put it in a small simulated market with two sellers. When one seller uses it and the other prices normally, almost nothing happens. Its price ends about 2% below the competitive price.

Then I gave both sellers the same rule.

<figure>
  <picture>
    <source srcset="/img/writing/pricing-rule-undercut-dark.svg" media="(prefers-color-scheme: dark)" />
    <img src="/img/writing/pricing-rule-undercut-light.svg" width="760" height="360" alt="Price over 100 rounds. When one seller uses the rule, its price stays about 2% below the competitive price. When both use it, the price falls to 29% below and stays there." />
  </picture>
  <figcaption>One run of the simulation. Prices are against the competitive price.</figcaption>
</figure>

They undercut each other until both hit the minimum they had set, 5% over cost. That's 29% below the competitive price, and together they lost 89% of their profit.

Neither seller did anything wrong. Each rule does what it was told. The problem only shows up when they meet.

## The other rules

I tried six rules this way. Alone, every one of them stayed within about 2% of the competitive price. If I had stopped there, I would have said they're all fine.

With both sellers on the same rule, a fixed margin and matching the cheapest rival still behaved. Undercutting and then jumping back up never settled, prices fell and jumped again and again. Matching the cheapest rival with a small raise now and then depended on luck, and sometimes prices crept up.

## The one that fooled me

One rule doesn't look at rivals at all. It changes the price a little, and keeps going the same way if profit went up.

In my first version, two sellers with that rule climbed almost to the price a monopoly would charge. It happened in 40 of 40 tries, and I thought it was the best result of the whole thing.

Then I noticed that in my simulation both sellers changed their prices at the same moment, every round. When I let them do it at random times, the price ended only about 3% above the competitive one. The climb was real, but only for sellers moving in step.

Undercutting didn't care. It was a price war with either timing.

## What I take from it

A rule tested against a normal competitor tells you little about what happens when your competitor uses the same rule. If many shops use the same pricing software, that isn't a rare case.

This is a simulation with two equal sellers and simple demand. I wrote the rules myself, they aren't taken from any product, and a real market would give other numbers.
