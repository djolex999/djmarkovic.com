---
title: "The agent that said it found nothing"
description: "A research agent ran four searches, found no usable source, and said so instead of describing something it hadn't seen."
date: 2026-12-14
draft: false
short: "I asked a research agent how Gemini animates an image while it's being generated. It ran four searches, found nothing usable, and said so instead of describing something. The screen I built after that uses only what we could check."
---

I'm building a waiting screen in an app that makes images for small businesses. An image takes a while, so I wanted something better than a spinner. I asked a research agent how Gemini shows an image while it's being generated.

It ran four searches and came back with "no usable source." It also listed what it hadn't found: no shimmer, no gradual reveal, no haptics. It didn't describe an animation it hadn't seen.

That changed the design. The image service I use doesn't send a partial image or a percentage, so I didn't build a blur reveal or a progress bar. The screen only moves when the job actually moves to a new stage.

An agent that says "I don't know" is less exciting than one that gives an answer. Here it saved me from building something fake.
