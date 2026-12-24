---
title: "The limit that let everyone in"
description: "The daily AI limit in pripremi.rs let every request through when its database failed. It was written that way, in a comment."
date: 2026-12-24
draft: false
short: "The daily limit on AI calls in pripremi.rs did nothing when its database failed. It was even written that way in a comment. Now the paid routes stop, and export keeps working."
---

On [pripremi.rs](https://pripremi.rs) every teacher has a daily limit on AI calls, because each one costs me money. It's just a counter in the database.

In September I had a second AI model audit the code, and it asked what happens when that counter can't be read. The answer was already there, in a comment:

`// Fail open: never block users on DB errors`

Sounds nice. But it means that when the database goes down, my spending limit goes with it.

Now the routes that call a model return a 503 if the counter can't be read. Export still works, since it doesn't cost me anything.

I also added tests that break the database on purpose. Six of the nine failed on the old code.

I still fail open in some places. I just check what it costs first.
