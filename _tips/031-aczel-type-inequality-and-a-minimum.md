---
title: "Aczel-type inequality and a minimum"
topic: "Analysis tricks"
order: 31
type: pdf
file: "assets/tips/031.pdf"
pages: 1
note: "Proves (a^2-b^2)(c^2-d^2) <= (ac-bd)^2 via the identity (a^2-b^2)(c^2-d^2) = (ac-bd)^2 - (ad-bc)^2, then uses it to find min of sqrt(5x-4) - sqrt(x-4) = 8/sqrt(5) at x = 24/5, checked by derivative."
---

### Aczel-type inequality

$$(a^2 - b^2)(c^2 - d^2) \le (ac - bd)^2,$$

with equality only if $$ad = bc$$.

**Proof.**

$$(a^2 - b^2)(c^2 - d^2) = (ac - bd)^2 - (ad - bc)^2.$$

(A boxed side calculation factors the left side:

$$\begin{aligned}
&[a(d+c) - b(c+d)]\,[a(c-d) + b(c-d)] \\
&= (a+b)(a-b)(c+d)(c-d).)
\end{aligned}$$

### Example

Find the minimum of $$f(x) = \sqrt{5x - 4} - \sqrt{x - 4}$$.

Write

$$f(x) = \sqrt{5}\,\sqrt{x - \tfrac{4}{5}} - 1\cdot\sqrt{x - 4}.$$

By the inequality with $$a = \sqrt5$$, $$b = 1$$, $$c = \sqrt{x - \frac45}$$, $$d = \sqrt{x-4}$$:

$$\begin{aligned}
f(x) &\ge \sqrt{5 - 1}\,\sqrt{\big(x - \tfrac{4}{5}\big) - (x - 4)} \\
&= 2\cdot\frac{4}{\sqrt5}.
\end{aligned}$$

**Also by derivative.**

$$\begin{aligned}
f'(x) &= \frac{5}{2\sqrt{5x-4}} - \frac{1}{2\sqrt{x-4}} \\
&= \frac{5\sqrt{x-4} - \sqrt{5x-4}}{2\sqrt{(5x-4)(x-4)}} = 0
\end{aligned}$$

$$\Longrightarrow\ 25(x - 4) = 5x - 4 \ \Longrightarrow\ x^* = \frac{96}{20} = \frac{24}{5}.$$

$$f(x^*) = 2\sqrt5 - \frac{2}{\sqrt5} = \frac{8}{\sqrt5}.$$

And

$$\begin{aligned}
f''(x) = {}&5\cdot\tfrac{5}{2}\cdot\big(-\tfrac12\big)(5x-4)^{-\frac32} \\
&- \tfrac12\cdot\big(-\tfrac12\big)(x-4)^{-\frac32},
\end{aligned}$$

with $$f''(x^*) > 0$$, so $$x^* = \frac{24}{5}$$ is the minimum and $$\min f = \frac{8}{\sqrt5}$$.
