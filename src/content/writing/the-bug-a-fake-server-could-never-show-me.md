---
title: "The bug a fake server could never show me"
description: "Muninn's live transcript passed every test against a fake server. A real network and real TLS would have broken it."
date: 2026-12-18
draft: false
short: "Muninn's live transcript passed every test against a fake local server. A reviewer found two bugs the fake could never show. A dead network froze it, and the first real encrypted connection would have crashed."
---

[Muninn](/writing/most-of-an-app-for-39-dollars), my meeting-notes app, can stream a call to Speechmatics for a live transcript. It's written in Rust, over a WebSocket.

I tested it against a small fake server on my machine, and every test passed. Then a reviewer agent read the code and found two bugs.

The first was a dead network. My fake server always closed the connection cleanly. A real network that drops sends nothing, no close and no error. So the app kept sending into nothing, the transcript froze, and Stop could hang for minutes.

Now silence counts as failure. If Speechmatics says nothing for 5 seconds, the connection is dead, and every network wait has a time limit. A new fake server that just goes quiet tests it. Stop now takes under 2.5 seconds.

The second was encryption. My tests used plain `ws://`. The real service uses `wss://`. My dependencies pulled in two crypto backends for rustls, and with two and none chosen, it panics. The first real call would have crashed. The fix is a few lines that pick one at startup, plus a test with a real handshake.

Both bugs came from the fake server being nicer than the real one.
