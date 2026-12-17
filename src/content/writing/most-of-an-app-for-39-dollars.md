---
title: "Most of an app for $39 of headless agents"
description: "Unattended Claude jobs wrote most of Muninn, my meeting-notes app. Five reviews later, nobody had run it once."
date: 2026-12-17
draft: false
short: "Unattended Claude Code jobs wrote eleven milestones of Muninn, my meeting-notes app, for $39 in API costs. Three reviews found 36 problems. The first time anyone actually ran it, it found things none of them did."
---

Muninn is a menu bar app I'm building for my meeting notes. It records a call and writes up a summary.

I wrote the first two milestones myself, in a normal Claude Code session. Milestones M2 to M12 I didn't write. They were built by unattended `claude -p` jobs running on an API key, one after another, while I did other things.

There were 15 build, review and fix jobs. Each cost between $0.21 and $2.85, and together they came to $39.04. About 25,000 lines came from those jobs and about 4,500 from my session.

The agents ran without me watching, so the guards mattered more than the prompts. The runner checks every job spec against a fixed list of dependencies and installs them itself. A job can't edit the scripts that run the chain. The chain only commits when the checks are green. Three automated security reviews still found smaller holes each time. The last one is written down, not fixed: the API key is in the job's environment.

Then came the reviews. Three Sonnet reviews found 36 problems. An Opus review checked all of them again, and 33 still held. The worst was that "Rerun summary" and "Enhance notes" deleted every ticked action and hand edit, with no backup.

After all of that, nobody had run the app once.

The first real test was on 22 November. Claude ran the app through computer use while I talked. All six steps passed. It also found what five reviews hadn't: Whisper repeated one sentence about 50 times, and wrote lines on a track that was silent.

Since then I have used it on a lot of real calls.
