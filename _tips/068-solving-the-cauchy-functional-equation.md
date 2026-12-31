---
title: "Solving the Cauchy functional equation"
topic: "Analysis tricks"
order: 68
type: pdf
file: "assets/tips/068.pdf"
pages: 2
note: "Shows a continuous g with g(t+s)=g(t)g(s) is either 0 or positive, then h=log g satisfies h(t+s)=h(t)+h(s), which forces h(x)=cx by going from ℕ to ℤ to ℚ to ℝ via continuity, so g(t)=e^{-λt}."
---

### Goal

Let $$g$$ be continuous with

$$
g(t+s) = g(t)\,g(s) \quad \text{for all } s, t \ge 0 .
$$

Want to show: $$g(t) = e^{-\lambda t}$$ (or $$g \equiv 0$$).

This is the same as part 2 below: put $$h(t) = \log g(t)$$. Then

$$
h(s+t) = h(t) + h(s) \;\Longrightarrow\; h(t) = -\lambda t .
$$

### Part 1: g is either 0 or positive

$$
g(t) = \left[g\!\left(\tfrac{t}{2}\right)\right]^2 \ge 0 .
$$

Assume $$g(t_0) = 0$$. Then $$\left[g\!\left(\tfrac{t_0}{2}\right)\right]^2 = 0$$, so $$g\!\left(\tfrac{t_0}{2}\right) = 0$$. Repeating,

$$
\left[g\!\left(\tfrac{t_0}{2^n}\right)\right]^{2^n} = 0 .
$$

Since $$g$$ is continuous, let $$n \to \infty$$: $$g(0) = 0$$. Then for all $$t \ge 0$$,

$$
g(t) = g(t)\,g(0) = 0 .
$$

So in the other case, $$g(t) > 0$$ everywhere, and $$h = \log g$$ is defined.

### Part 2: solve h(s + t) = h(s) + h(t)

(1) $$t, s \in \mathbb{N}$$:

$$
\begin{aligned}
h(n) &= h(n-1) + h(1) = h(1) + (n-1)h(1) \\
&= n\,h(1) = cn .
\end{aligned}
$$

(2) $$t, s \in \mathbb{Z}$$: since $$h(0) = 2h(0)$$, we get $$h(0) = 0$$. Then

$$
0 = h(n-n) = h(n) + h(-n), \quad h(-n) = -cn .
$$

(3) $$t, s \in \mathbb{Q}$$:

$$
h(1) = h\!\left(n\cdot\tfrac{1}{n}\right) = n\,h\!\left(\tfrac{1}{n}\right),
\quad h\!\left(\tfrac{1}{n}\right) = \frac{c}{n} .
$$

(4) $$t, s \in \mathbb{R}$$: there are $$q_n \in \mathbb{Q}$$ with $$\lim_{n\to\infty} q_n = x$$. By continuity,

$$
\begin{aligned}
h(x) &= h\!\left(\lim_{n\to\infty} q_n\right) = \lim_{n\to\infty} h(q_n) \\
&= \lim_{n\to\infty} c\,q_n = cx .
\end{aligned}
$$

So $$h(t) = ct$$, and with $$c = -\lambda$$, $$g(t) = e^{-\lambda t}$$.

*Note:* step (3) shows only $$h(1/n) = c/n$$; $$h(m/n) = cm/n$$ then follows from step (1).
