---
title: Deobfuscating Alpöge’s Proof That the Skolem Problem Is Decidable
date: 2026-12-14 00:00:00 -0500
description: A guide to the Lean proof that we can decide whether an integer linear recurrence ever reaches zero.
---

**TL;DR** — The Skolem problem is decidable. [Explore the deobfuscated Lean code]({{ '/project-03-site/src/index.html' | relative_url }}) or [jump straight to the proof of `skolemDecidable`]({{ '/project-03-site/src/P/M59839.html' | relative_url }}#L33).

Start with 8 and −5 and add the last two terms to get the next one, just as you would with the Fibonacci sequence. We get 8, −5, 3, −2, 1, −1, 0. Now change −5 to −6. This time we get 8, −6, 2, −4, −2, and we can stop. Two consecutive negative terms guarantee that every term from here on will be negative.

More generally, start with *d* integers and let each new term be a fixed integer linear combination of the preceding *d* terms. The **Skolem problem** asks whether there's an algorithm that can decide, for any such recurrence, whether the sequence ever hits zero. If a zero turns up, we're done. How do we know when to stop looking if it never does?

I used GPT-6.3-Astra Ultra to deobfuscate the Lean source for [Project 03]({{ '/project-03-site/index.html' | relative_url }}), which contains a proof that the Skolem problem is decidable. The [original Lean code](https://github.com/Deicyde/alpoge-dec14/tree/main/Arithmetic/project-03) is by Levent Alpöge, an anonymous collaborator, and Claude. Andrew Sutherland [verified the proof against the published statement](https://math.mit.edu/~drew/alpoge-anon-claude/project-03/index.html#SkolemProblemProved).

The proof gives us a stopping rule. From *d* and the largest absolute value among the coefficients and starting terms, we can compute a bound *B*. If a zero occurs anywhere in the sequence, one must occur at or before index *B*. The [explicit bound]({{ '/project-03-site/src/Statements/SkolemProblem.html' | relative_url }}#L94) involves a tower of powers of two, so even for the second example above it's far too large for a practical search.

If you're curious about the Lean code, start with [the definition of `SkolemDecidable`]({{ '/project-03-site/src/Statements/SkolemProblem.html' | relative_url }}#L33). The theorem that proves it is called `w633003` in the original source. In this version it's called [`skolemDecidable`]({{ '/project-03-site/src/P/M59839.html' | relative_url }}#L33). Click the theorem name in the source to explore its dependencies, or read [how the proof gets from bounds on zeros to an algorithm]({{ '/project-03-site/notes/Approximation.html' | relative_url }}#from-those-zeros-to-the-skolem-algorithm).
