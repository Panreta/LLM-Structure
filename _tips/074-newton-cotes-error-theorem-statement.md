---
title: "Newton-Cotes error theorem statement"
topic: "Numerical analysis"
order: 74
type: image
file: "assets/tips/074.png"
note: "States the closed (n+1)-point Newton-Cotes error: h^{n+3}f^{(n+2)}(ξ)/(n+2)! ∫_0^n t^2(t-1)…(t-n)dt for even n and h^{n+2}f^{(n+1)}(ξ)/(n+1)! ∫_0^n t(t-1)…(t-n)dt for odd n."
source: "numerical analysis textbook theorem (Burden & Faires, Numerical Analysis)"
---

Textbook statement of the error in closed Newton–Cotes rules.

Let $$\sum_{i=0}^{n} a_i f(x_i)$$ be the $$(n+1)$$-point closed Newton–Cotes formula, with $$x_0 = a$$, $$x_n = b$$ and $$h = (b-a)/n$$. Then there is $$\xi \in (a,b)$$ such that:

### n even, f in C^(n+2)[a, b]

$$
\begin{aligned}
\int_a^b f(x)\,dx = \sum_{i=0}^{n} a_i f(x_i)
&+ \frac{h^{n+3} f^{(n+2)}(\xi)}{(n+2)!} \\
&\cdot \int_0^n t^2 (t-1)\cdots(t-n)\,dt .
\end{aligned}
$$

### n odd, f in C^(n+1)[a, b]

$$
\begin{aligned}
\int_a^b f(x)\,dx = \sum_{i=0}^{n} a_i f(x_i)
&+ \frac{h^{n+2} f^{(n+1)}(\xi)}{(n+1)!} \\
&\cdot \int_0^n t (t-1)\cdots(t-n)\,dt .
\end{aligned}
$$

For even $$n$$ the rule gains one extra order: it is exact for polynomials of degree $$n+1$$, not just $$n$$.
