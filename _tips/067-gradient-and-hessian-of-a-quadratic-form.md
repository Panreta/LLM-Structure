---
title: "Gradient and Hessian of a quadratic form"
topic: "Analysis tricks"
order: 67
type: pdf
file: "assets/tips/067.pdf"
pages: 1
note: "Treats Df(x) as a linear map and expands f(x+Δx) for f(x)=½x^T A x to get ∇f=½(A+A^T)x (=Ax for symmetric A) and the second derivative as the bilinear form with matrix A/2 in the Taylor term (Hessian ½(A+A^T))."
---

Margin note: matrices are a convenient way to write this, but there is also a proof with linear maps. The source is the differential operator plus the binomial expansion.

### Question

$$f(x) = \frac12 x^T A x, \qquad \nabla^2 f(x) = \;?$$

### Derivative as a linear map

Let $$f: V \to W$$, where $$V, W$$ are vector spaces. Then

$$
f(x+\Delta x) = f(x) + Df(x)\cdot\Delta x + O(\Delta x^2),
$$

where $$Df: V \to \mathcal{L}(V,W)$$, the set of linear maps from $$V$$ to $$W$$. So $$Df(x)\cdot\Delta x \in W$$.

*Remark:* $$Df(x) \in \mathcal{L}(V,W) \cong M_{V\to W}$$ (matrices). The image $$Df(x)(e_j)$$ matches column $$A_{:j}$$ of the matrix.

### First derivative

For $$f(x) = \frac12 x^T A x$$:

$$
\begin{aligned}
f(x+\Delta x) &= \tfrac12 (x+\Delta x)^T A (x+\Delta x) \\
&= \tfrac12 x^T A x + \tfrac12 \Delta x^T A x \\
&\quad + \tfrac12 x^T A \Delta x + \tfrac12 \Delta x^T A \Delta x .
\end{aligned}
$$

Compare with the Taylor expansion $$f(x+\Delta x) = f(x) + Df(x)\Delta x + O(\Delta x^2)$$. Since $$\Delta x^T A x \in \mathbb{R}$$, it equals its own transpose. Then

$$
\begin{aligned}
Df(x)\cdot\Delta x &= \tfrac12 \Delta x^T A x + \tfrac12 x^T A \Delta x \\
&= \tfrac12 x^T A^T \Delta x + \tfrac12 x^T A \Delta x ,
\end{aligned}
$$

$$
Df(x) = \tfrac12 x^T A^T + \tfrac12 x^T A .
$$

Here $$Df: \mathbb{R}^{n} \to \mathcal{L}(\mathbb{R}^{n}, \mathbb{R})$$, and $$Df(x) \in \mathcal{L}(\mathbb{R}^n,\mathbb{R}) \cong \mathbb{R}^{n\times 1}$$, which gives $$\nabla f(x)$$:

$$
Df(x)\cdot\Delta x \iff (\nabla f(x))^T \Delta x ,
$$

$$
\nabla f(x) = \left(\tfrac12 A + A^T\right) x .
$$

*Note:* this should read $$\nabla f(x) = \tfrac12 (A + A^T)\,x$$; the next line uses the correct form.

$$
\nabla^2 f = \tfrac12 (A + A^T).
$$

When $$A$$ is symmetric, $$\nabla^2 f = A$$. (The notes write $$\nabla f$$ on this line; the second derivative is meant.)

### More precisely: the second derivative

Write

$$
\begin{aligned}
f(x+\Delta x) = f(x) &+ Df(x)\Delta x \\
&+ D^2 f(x)\cdot(\Delta x, \Delta x) + o(\Delta x^3).
\end{aligned}
$$

Here $$D^2 f: \mathbb{R}^{n} \to \mathcal{L}(V, \mathcal{L}(V,W)) \cong \mathcal{BL}(V,W)$$, the bilinear maps. So $$D^2 f(x) \in \mathcal{BL}(V,W)$$. Matching terms:

$$
\tfrac12 \Delta x^T A \Delta x = D^2 f(x)\cdot(\Delta x, \Delta x).
$$

Since

$$
\begin{aligned}
D^2 f(x) &\in \mathcal{L}(\mathbb{R}^n, \mathcal{L}(\mathbb{R}^n, \mathbb{R})) \\
&\cong \mathcal{L}(\mathbb{R}^n, \mathbb{R}^n) \cong M_{n\times n}(\mathbb{R}),
\end{aligned}
$$

write it as a matrix $$M$$: $$\Delta x^T M \Delta x = \tfrac12 \Delta x^T A \Delta x$$, so $$M = \dfrac{A}{2}$$.

*Note:* the remainders should be $$o(\lVert\Delta x\rVert)$$ and $$o(\lVert\Delta x\rVert^2)$$. With the usual Taylor form, the quadratic term is $$\tfrac12 D^2 f(x)(\Delta x,\Delta x)$$; then the Hessian is $$A$$ (for symmetric $$A$$), matching the first part, while $$M = A/2$$ is half of it.
