---
title: "Gradient is steepest ascent direction"
topic: "Analysis tricks"
order: 63
type: pdf
file: "assets/tips/063.pdf"
pages: 1
note: "Using the directional derivative f'(x;d)=<∇f(x),d> and Cauchy-Schwarz, the unit direction d* maximizing the increase of f must be parallel to ∇f(x)."
---

### Setup

Let $$d^*$$ be the direction in which $$f$$ grows fastest at $$x$$:

$$
f(x+td^*) - f(x) \ge f(x+td) - f(x), \quad d^* \ne d, \quad t > 0 .
$$

The directional derivative is

$$
f'(x;d) \overset{\Delta}{=} \lim_{t\to 0^+} \frac{f(x+td) - f(x)}{t} .
$$

### Claim

$$d^* = \nabla f(x)$$.

### Proof

Divide by $$t$$ and let $$t \to 0^+$$:

$$
f'(x;d^*) \ge f'(x;d)
\;\Longrightarrow\;
\langle \nabla f(x), d^* \rangle \ge \langle \nabla f(x), d \rangle .
$$

By Cauchy–Schwarz,

$$
\langle \nabla f(x), d \rangle \le \lVert \nabla f(x)\rVert \, \lVert d\rVert ,
$$

with equality only if $$d \parallel \nabla f(x)$$. Hence

$$
d^* \parallel \nabla f(x) .
$$

*Note:* the argument assumes all directions have the same length (say $$\lVert d\rVert = 1$$), and equality needs $$d$$ to point the same way as $$\nabla f(x)$$, not just be parallel; so $$d^*$$ is $$\nabla f(x)$$ up to a positive scale.
