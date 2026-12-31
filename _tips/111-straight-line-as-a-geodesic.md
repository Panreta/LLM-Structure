---
title: "Straight line as a geodesic"
topic: "Miscellaneous"
order: 111
type: pdf
file: "assets/tips/111.pdf"
pages: 1
note: "Proves the straight line is the shortest curve between P and Q in R^n because the geodesic equation with zero Christoffel symbols reduces to x''=0, so x = at + b."
---

**Theorem.** Let $$P, Q \in \mathbb{R}^n$$. The straight line is the shortest curve between them.

Straight line: $$l = P + t(Q - P)$$, $$t \in \mathbb{R}$$.

Take a parametrized curve $$l : \mathbb{R} \to \mathbb{R}^n$$ with $$l(0) = P$$, $$l(1) = Q$$. Its length is

$$\int_0^1 \lVert l'(t)\rVert\,dt.$$

**Proof 1.** Write the curve as $$r(t) = \big(x^{(1)}(t), \dots, x^{(n)}(t)\big)$$. The geodesic equation is

$$\frac{d^2x^i}{dt^2} + \Gamma^i_{jk}\,\frac{dx^j}{dt}\,\frac{dx^k}{dt} = 0. \qquad (1)$$

In $$\mathbb{R}^n$$ with the usual coordinates, $$\Gamma^i_{jk} = 0$$ (2). So

$$\frac{d^2x^i}{dt^2} = 0.$$

Solving gives $$x^i = a^i t + b^i$$, with the constants fixed by the boundary conditions $$x(0) = P$$, $$x(1) = Q$$. That is $$b = P$$, $$a = Q - P$$: the straight line.

*Note:* the notes write the boundary conditions componentwise as $$x^i(0) = P$$, $$x^i(1) = Q$$; they mean the $$i$$-th components $$P^i$$, $$Q^i$$. Also, the geodesic equation only says the line is a critical point of length; that it is the minimum needs one more step (for example $$\lVert Q - P\rVert = \lVert\int_0^1 l'\rVert \le \int_0^1 \lVert l'\rVert$$). The proof is only sketched.
