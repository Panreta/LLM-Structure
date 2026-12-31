---
title: "Density of X-Y by change of variables"
topic: "Probability"
order: 114
type: pdf
file: "assets/tips/114.pdf"
pages: 1
note: "For X uniform on (0,1) and Y with density (1/2)e^{-y/2}, finds the density of Z = X - Y via the substitution U = X, Z = X - Y (Jacobian 1) and integrating out u on each range of z."
---

**Problem.** The pair $$(X, Y)$$ has density

$$f(x, y) = \begin{cases}
\tfrac12 e^{-y/2}, & 0 < x < 1,\ y > 0, \\
0, & \text{otherwise.}
\end{cases}$$

Let $$Z = X - Y$$. Find the density of $$Z$$.

**Proof.** Let $$D = \{(x, y) : 0 < x < 1,\ y > 0\}$$. Set

$$\begin{cases} U = X \\ Z = X - Y \end{cases} \;\Rightarrow\; \begin{cases} X = U \\ Y = U - Z. \end{cases}$$

The Jacobian is

$$J(X, Y \to U, Z) = \left\lvert \det\begin{pmatrix} 1 & 0 \\ 1 & -1 \end{pmatrix} \right\rvert = 1.$$

So

$$\begin{aligned}
g(u, z) &= f(x, y)\cdot J(X, Y \to U, Z) \\
&= \tfrac12\exp\Big(\tfrac{z}{2} - \tfrac{u}{2}\Big)\,\mathbb{1}(D),
\end{aligned}$$

where in the new variables $$D = \{(u, z) : 0 < u < 1,\ z < u\}$$.

Integrate out $$u$$; the limits depend on $$z$$:

1. $$0 \le z < 1$$: $$u$$ runs from $$z$$ to $$1$$.
$$f_Z(z) = \int_z^1 \tfrac12\exp\Big(\tfrac{z}{2} - \tfrac{u}{2}\Big)du = 1 - \exp\Big(\tfrac{z}{2} - \tfrac12\Big).$$
2. $$z < 0$$: $$u$$ runs over all of $$(0, 1)$$.
$$f_Z(z) = \int_0^1 \tfrac12\exp\Big(\tfrac{z}{2} - \tfrac{u}{2}\Big)du = e^{z/2}\big(1 - e^{-1/2}\big).$$
3. $$z \ge 1$$: the region is empty, so $$f_Z(z) = 0$$. $$\square$$
