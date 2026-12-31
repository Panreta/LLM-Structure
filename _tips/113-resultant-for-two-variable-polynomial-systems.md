---
title: "Resultant for two-variable polynomial systems"
topic: "Miscellaneous"
order: 113
type: pdf
file: "assets/tips/113.pdf"
pages: 1
note: "Shows that f and g share a root iff their Sylvester resultant vanishes, and solves 5x^2-6xy+5y^2-16=0, 2x^2-(1+y)x+y^2-y-4=0 by setting the resultant in x, 32(y-2)(y-1)(y+1)^2, to zero."
---

**Lemma.** Let $$f(x), g(x) \in F[x]$$ be non-constant, with $$\deg f = m$$ and $$\deg g = n$$. Then $$f, g$$ are coprime $$\iff$$ there exist $$u, v$$ with $$\deg u < n$$, $$\deg v < m$$, such that $$u(x)f(x) = v(x)g(x)$$.

*Note:* this should read "not coprime" (with $$u, v$$ not both zero): a common factor is exactly what allows $$uf = vg$$ with such small degrees. The conclusion below indeed says "not coprime".

**Proof (intuition).** Write $$f = \sum a_i x^i$$, $$g = \sum b_j x^j$$, $$u = \sum u_i x^i$$, $$v = \sum v_j x^j$$. Compare coefficients in $$uf = vg$$:

$$\begin{aligned}
a_0u_0 &= b_0v_0 \\
a_1u_0 + a_0u_1 &= b_1v_0 + b_0v_1 \\
&\ \,\vdots \\
a_mu_{n-2} + a_{m-1}u_{n-1} &= b_nv_{m-2} + b_{n-1}v_{m-1} \\
a_mu_{n-1} &= b_nv_{m-1}
\end{aligned}$$

This is a homogeneous linear system in the $$m + n$$ unknowns $$u_i, v_j$$. It has a nonzero solution exactly when its determinant vanishes. That determinant is the resultant (Sylvester's resultant):

$$\operatorname{res}(f, g) = \det\begin{pmatrix}
a_0 & a_1 & \cdots & a_m & & \\
& a_0 & \cdots & a_{m-1} & a_m & \\
& & \ddots & & & \ddots \\
b_0 & b_1 & \cdots & b_n & & \\
& b_0 & b_1 & \cdots & b_n & \\
& & \ddots & & & \ddots
\end{pmatrix}$$

with $$n$$ rows of $$a$$'s and $$m$$ rows of $$b$$'s, each row shifted one place right.

$$\Rightarrow\quad f, g \text{ not coprime} \iff \operatorname{res}(f, g) = 0.$$

### Example

$$\begin{cases}
5x^2 - 6xy + 5y^2 - 16 = 0 \\
2x^2 - (1 + y)x + y^2 - y - 4 = 0
\end{cases}$$

$$\begin{aligned}
f(x) &= 5x^2 - 6xy + 5y^2 - 16, \\
g(x) &= 2x^2 - (1 + y)x + y^2 - y - 4.
\end{aligned}$$

Treat $$y$$ as a constant. Which $$y$$ allow an $$x$$ satisfying both equations? Exactly those with $$\operatorname{res}(f, g) = 0$$:

$$\det\begin{pmatrix}
5 & -6y & 5y^2 - 16 & 0 \\
0 & 5 & -6y & 5y^2 - 16 \\
2 & -(1 + y) & y^2 - y - 4 & 0 \\
0 & 2 & -(1 + y) & y^2 - y - 4
\end{pmatrix}$$

$$= 32(y - 2)(y - 1)(y + 1)^2 = 0.$$

(Here the rows list coefficients from $$x^2$$ down to $$x^0$$.)

Side work:

1. $$y = 2$$: $$5x^2 - 12x + 4 = 0$$ gives $$x = \tfrac25$$ or $$x = 2$$; $$2x^2 - 3x - 2 = 0$$ gives $$x = -\tfrac12$$ or $$x = 2$$. Common root: $$x = 2$$.
2. $$y = 1$$: $$x = -1$$.
3. $$y = -1$$: $$x = 1$$.

Solutions: $$(2, 2)$$, $$(-1, 1)$$, $$(1, -1)$$.
