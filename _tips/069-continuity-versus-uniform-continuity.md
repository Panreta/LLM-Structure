---
title: "Continuity versus uniform continuity"
topic: "Analysis tricks"
order: 69
type: pdf
file: "assets/tips/069.pdf"
pages: 2
note: "Contrasts ε-δ continuity with uniform continuity (Cantor's theorem on closed intervals, bounded derivative ⇒ uniform continuity, Lipschitz) and proves √x is uniformly continuous on [0,∞) while x^n (n≥2) and sin(1/x) on (0,1) are not, using sequences s_n,t_n."
---

### Continuity

If $$\lim_{x\to x_0} f(x) = f(x_0)$$, then $$f$$ is continuous at $$x = x_0$$ (in particular, $$f$$ is defined there).

In $$\varepsilon$$–$$\delta$$ language: for every $$\varepsilon > 0$$ there is $$\delta(\varepsilon, x_0) > 0$$ such that

$$
\lvert x - x_0\rvert < \delta \;\Longrightarrow\; \lvert f(x) - f(x_0)\rvert < \varepsilon .
$$

If $$f$$ is continuous at every point of a set $$X$$, it is continuous on $$X$$.

Basic theorems (on a closed interval):

1. $$f$$ is bounded.
2. $$f$$ attains its supremum and infimum.
3. Intermediate value theorem.

### Uniform continuity

Let $$f$$ be defined on $$X$$ (an open or closed interval). $$f$$ is uniformly continuous if for every $$\varepsilon > 0$$ there is $$\delta(\varepsilon) > 0$$ such that for all $$x', x'' \in X$$,

$$
\lvert x' - x''\rvert < \delta \;\Longrightarrow\; \lvert f(x') - f(x'')\rvert < \varepsilon .
$$

Here $$\delta$$ depends on $$\varepsilon$$ only, not on the point.

Basic theorems:

1. Cantor's theorem: a function continuous on a bounded closed interval is uniformly continuous. (Side note: the rate of change is under control; the graph is "not too steep".)
2. Bounded derivative implies uniformly continuous:

$$
\begin{aligned}
\lvert f(x_1) - f(x_2)\rvert &= \lvert f'(\xi)\rvert\,\lvert x_1 - x_2\rvert \\
&\le M\lvert x_1 - x_2\rvert \le M\delta .
\end{aligned}
$$

The converse fails: uniformly continuous does not imply a bounded derivative. Example: $$y = \sqrt{x}$$, whose derivative $$y' = \frac{1}{2\sqrt{x}}$$ is unbounded.

Margin notes:

- Absolute continuity: on $$[a,b]$$, if $$\sum_i \lvert b_i - a_i\rvert < \delta$$ then $$\sum_i \lvert f(b_i) - f(a_i)\rvert < \varepsilon$$.
- Lipschitz condition: $$\lvert f(a) - f(b)\rvert \le K\lvert a - b\rvert$$. The smallest such $$K$$ is the Lipschitz constant.

### Example 1: sqrt(x) is uniformly continuous on [0, +∞)

Claim: for all $$x_1, x_2 \ge 0$$, $$\sqrt{x_1} + \sqrt{x_2} \ge \sqrt{\lvert x_2 - x_1\rvert}$$.

Without loss of generality $$x_2 \ge x_1 \ge 0$$. Then $$x_2 \ge \lvert x_2 - x_1\rvert$$, so

$$
\sqrt{x_1} + \sqrt{x_2} \ge \sqrt{x_2} \ge \sqrt{\lvert x_2 - x_1\rvert} .
$$

When $$x_1 \ne x_2$$:

$$
\begin{aligned}
\lvert\sqrt{x_2} - \sqrt{x_1}\rvert
&= \frac{\lvert x_2 - x_1\rvert}{\sqrt{x_2} + \sqrt{x_1}}
\le \frac{\lvert x_2 - x_1\rvert}{\sqrt{\lvert x_2 - x_1\rvert}} \\
&= \sqrt{\lvert x_2 - x_1\rvert} < \sqrt{\delta} = \varepsilon .
\end{aligned}
$$

So $$\delta = \varepsilon^2$$ works.

### Example 2: x^n (n ≥ 2) is not uniformly continuous on [0, +∞)

For $$n = 2$$: for $$n \in \mathbb{N}$$ take $$s_n = n$$ and $$t_n = n + \frac{1}{2n}$$. Then

$$
0 < t_n - s_n = \frac{1}{2n} < \frac{1}{n} ,
$$

$$
\begin{aligned}
t_n^2 - s_n^2 &= (t_n + s_n)(t_n - s_n) \\
&= \frac{1}{2n}\left(2n + \frac{1}{2n}\right) > 1 .
\end{aligned}
$$

So $$x^2$$ is not uniformly continuous on $$[0, +\infty)$$.

For $$n \ge 3$$: when $$x_2 > x_1 \ge 1$$, $$x_2^n - x_1^n > x_2^2 - x_1^2$$, so the same points work.

### Example 3: sin(1/x) is not uniformly continuous on (0, 1)

Take

$$
s_n = \frac{1}{2n\pi + \frac{\pi}{2}} \in (0,1), \qquad t_n = \frac{1}{2n\pi} \in (0,1).
$$

Then

$$
0 < t_n - s_n = \frac{\frac{\pi}{2}}{2n\pi\left(2n\pi + \frac{\pi}{2}\right)} < \frac{1}{2n\pi} < \frac{1}{n} .
$$

But

$$
\left\lvert \sin\frac{1}{t_n} - \sin\frac{1}{s_n}\right\rvert = \left\lvert \sin\left(2n\pi + \frac{\pi}{2}\right)\right\rvert = 1 .
$$

### More margin notes

- $$\operatorname{sgn}(xy) = \operatorname{sgn}x \cdot \operatorname{sgn}y$$
- $$\begin{aligned}\Delta^2 f(x,y) = {}& f(x+\Delta x, y+\Delta y) - f(x+\Delta x, y) \\ & - f(x, y+\Delta y) + f(x,y)\end{aligned}$$
- $$\left\lvert \sin\frac{n\pi}{2} - \sin\frac{(n+1)\pi}{2}\right\rvert = 1$$ for $$n \in \mathbb{Z}^+$$
- $$\left\lvert \cos\frac{(2n+1)\pi}{2} - \cos n\pi\right\rvert = 1$$
- $$\sqrt{a+b} \le \sqrt{a} + \sqrt{b}$$ for $$a > 0$$, $$b > 0$$
