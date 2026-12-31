---
title: "Convex functions: one-sided derivatives (hw 3-4)"
topic: "Optimization"
order: 22
type: image
file: "assets/tips/022.jpg"
note: "Homework solution: (3) a subgradient is an ε-subgradient in the limit; (4) for convex φ on (a,b) the one-sided derivatives exist with φ'_-(x) ≤ φ'_+(x) and φ'_+(x1) ≤ φ'_-(x2) for x1 < x2, the start of proving φ is differentiable except at countably many points."
---

Homework on convex functions, parts (3) and (4). The page is cut off at the bottom; tip 23 continues it.

### (3) A subgradient is an ε-subgradient

Let $$f$$ be convex and $$\bar x \in \operatorname{dom} f$$, with

$$\partial f(\bar x) = \{ g \in \mathbb{R}^n : f(x) \ge f(\bar x) + g^T(x - \bar x),\ \forall x \in \mathbb{R}^n \}.$$

By (a), $$\partial_\varepsilon f(\bar x)$$ is not empty. Take $$g \in \partial f(\bar x)$$. Then for all $$\varepsilon \ge 0$$:

$$\begin{aligned}
g^T(x - \bar x) &\le f(x) - f(\bar x) \\
&\le f(x) - f(\bar x) + \varepsilon\lVert x - \bar x\rVert,
\end{aligned}$$

so

$$\frac{f(x) - f(\bar x) - g^T(x - \bar x)}{\lVert x - \bar x\rVert} \ge -\varepsilon.$$

Take the inf over $$x \to \bar x$$ on both sides: $$g \in \partial_\varepsilon f(\bar x)$$.

### (4) One-sided derivatives of a convex function

Let $$\varphi : (a,b) \to \mathbb{R}$$ be convex, $$a < b$$, $$a, b \in \mathbb{R}$$. Then for all $$x_1, x_2 \in (a,b)$$ and $$\lambda \in [0,1]$$:

$$\varphi(\lambda x_1 + (1-\lambda)x_2) \le \lambda\varphi(x_1) + (1-\lambda)\varphi(x_2).$$

**First attempt (abandoned).** If $$\lambda(x_1 - x_2) \ne 0$$:

$$\varphi[x_2 + \lambda(x_1 - x_2)] - \varphi(x_2) \le \lambda(x_1 - x_2)\,\frac{\varphi(x_1) - \varphi(x_2)}{x_1 - x_2}.$$

With $$\Delta x = \lambda(x_1 - x_2)$$:

$$\varphi(x_2 + \Delta x) - \varphi(x_2) = \Delta x\,\frac{\varphi(x_1) - \varphi(x_2)}{x_1 - x_2} - \varepsilon,$$

with $$\varepsilon \ge 0$$. Want to show: $$\varepsilon \sim o(\lambda(x_1 - x_2))$$. This can't be proved rigorously, so change to another way.

**Proof.**

1. Since $$\varphi$$ is convex, $$\partial\varphi(x) \ne \emptyset$$ for every $$x \in \operatorname{dom}\varphi$$, i.e.
   $$\varphi(y) \ge \varphi(x) + g(y - x), \quad \forall y,\ g \in \partial\varphi(x).$$
   Choose $$y = x + h$$ and $$y = x - h$$ with $$h > 0$$:
   $$\frac{\varphi(x+h) - \varphi(x)}{h} \ge g, \qquad \frac{\varphi(x) - \varphi(x-h)}{h} \le g.$$
   Take the inf in the first inequality and the sup in the second. So $$f'_+(x)$$ and $$f'_-(x)$$ exist for every $$x \in \operatorname{dom}\varphi$$, and $$f'_-(x) \le f'_+(x)$$.

2. Claim: for all $$x_1 < x_2$$ in $$\operatorname{dom}\varphi$$ and $$h > 0$$,
   $$\varphi(x_1 + h) + \varphi(x_2 - h) \le \varphi(x_2) + \varphi(x_1).$$
   Set
   $$\ell(x) = \frac{\varphi(x_2) - \varphi(x_1)}{x_2 - x_1}(x - x_1) + \varphi(x_1).$$
   Since $$\varphi$$ is convex, $$\ell \ge \varphi$$ on $$(x_1, x_2)$$, so
   $$\begin{aligned}
   \varphi(x_1) + \varphi(x_2) &= \ell(x_1+h) + \ell(x_2-h) \\
   &\ge \varphi(x_1+h) + \varphi(x_2-h).
   \end{aligned}$$
   [The page is cut off here.]

*Note:* the note writes $$f'_\pm$$ for $$\varphi'_\pm$$. The claim in step 2 also needs $$h < x_2 - x_1$$ so that both points stay in $$(x_1, x_2)$$.
