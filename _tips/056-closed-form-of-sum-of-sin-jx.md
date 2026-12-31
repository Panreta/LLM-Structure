---
title: "Closed form of sum of sin(jx)"
topic: "Analysis tricks"
order: 56
type: pdf
file: "assets/tips/056.pdf"
pages: 1
note: "Multiplies by sin(x/2) and telescopes with product-to-sum to get sum_{j=1}^n sin(jx) = sin((n+1)x/2) sin(nx/2) / sin(x/2) for x not a multiple of 2 pi."
---

Assume $$x \ne 2k\pi$$, so that $$\sin\frac{x}{2} \ne 0$$. Multiply and divide by $$\sin\frac{x}{2}$$:

$$
\sum_{j=1}^{n} \sin jx = \frac{\sin\frac{x}{2}\sum_{j=1}^{n} \sin jx}{\sin\frac{x}{2}} .
$$

### The key step (*)

Product to sum:

$$
\begin{aligned}
\sin\frac{x}{2}\,\sin jx = -\frac{1}{2}\Big[&\cos\!\left(jx+\frac{x}{2}\right) \\
&- \cos\!\left(-jx+\frac{x}{2}\right)\Big].
\end{aligned}
$$

So each term is a difference of two cosines. Summing over $$j = 1, \dots, n$$, the middle terms cancel (telescoping):

$$
\sin\frac{x}{2}\sum_{j=1}^{n} \sin jx = -\frac{1}{2}\left[\cos\frac{2n+1}{2}x - \cos\frac{x}{2}\right].
$$

### Result

$$
\begin{aligned}
\sum_{j=1}^{n} \sin jx
&= \frac{-\frac{1}{2}\left[\cos\frac{2n+1}{2}x - \cos\frac{x}{2}\right]}{\sin\frac{x}{2}} \\
&= \frac{\sin\frac{n+1}{2}x \,\sin\frac{nx}{2}}{\sin\frac{x}{2}} .
\end{aligned}
$$
