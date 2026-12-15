---
title: "Reading the AI-native SDLC playbook"
description: "I checked Anthropic's AI-native SDLC playbook against how I work, turned two hard rules into hooks, and planned my first shadow deploy."
date: 2026-12-15
draft: false
short: "I read Anthropic's AI-native SDLC playbook and checked it against how I already work. Most of it I had. The gap was that my hard rules were only advice, so I turned two of them into hooks. Next is shadow deploys, which I took from a Perplexity talk."
---

Anthropic published [The AI-native SDLC playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook) in August. It's long, about 40 minutes. The main idea is the same one I heard at [Perplexity's State of the Year](/writing/four-talks-one-bottleneck). Writing code is fast now. Planning, review and deploy are still slow.

I went through it and marked what I already do. Plan before building. A short CLAUDE.md that grows when the agent makes the same mistake twice. Tests first for bugs. Check the work before calling it done. Most of that was already in my setup.

The gap was enforcement. My hard rules live in CLAUDE.md: never touch `.env`, ask before deleting files, no deploy without my OK. The playbook says that's advice. A hook is what actually stops it.

So I added two. One runs before every shell command or edit. It blocks anything touching `.env`, and asks me first before a production deploy, `npm publish`, a force push, `rm -r` or a database push. The other runs when the agent says it's done. If the repo has a `verify` script and the code changed, it runs it, and a failure means the agent isn't done. I haven't seen either one catch anything real yet.

The other thing I'm adding isn't in the playbook. It's shadow deploys, and it comes from the Perplexity talks. Their search team moved from Python to Rust this way. Real traffic was copied to the new Rust service running in shadow, and its answers were compared with the old one's. Agents could deploy to shadow as much as they wanted. Only a human could promote to production.

I've tried the pattern on the side, but I don't use it in a product yet. The first real use will be pripremi.rs, the next time I change the model for lesson plans. Every request goes to the current model, and the teacher gets that answer. The same request, with personal data stripped, also goes to the new model in the background. It has its own cost cap and timeout, so if it fails, nobody notices. I compare the pairs: did it pass the same quality check, errors, latency, cost. Then I read the ones where they disagree most. I switch only when the new one is at least as good and cheaper, and first only for a small share of traffic.
