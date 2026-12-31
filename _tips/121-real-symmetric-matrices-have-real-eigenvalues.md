---
title: "Real symmetric matrices have real eigenvalues"
topic: "Linear algebra"
order: 121
type: image
file: "assets/tips/121.png"
note: "Comparing conj(x)^T A x computed two ways gives (conj(lambda) - lambda) conj(x)^T x = 0, so eigenvalues of a real symmetric matrix are real."
---

*Translated from a short web excerpt.*

**Claim.** The eigenvalues of a real symmetric matrix are real.

Let $$A$$ be a real symmetric matrix with eigenvalue $$\lambda$$ and eigenvector $$x$$. Write $$\bar A, \bar\lambda, \bar x$$ for the complex conjugates (for matrices and vectors, conjugate each entry).

First:

$$\begin{aligned}
\bar x^TAx &= \bar x^T\bar{\bar A}x = (\bar A^T\bar x)^Tx = (\bar A\bar x)^Tx \\
&= \big(\overline{Ax}\big)^Tx = \big(\overline{\lambda x}\big)^Tx = \bar\lambda\,\bar x^Tx. \qquad (1)
\end{aligned}$$

(This uses $$\bar A = A$$ because $$A$$ is real, and $$A^T = A$$.)

Also:

$$\bar x^TAx = \bar x^T\lambda x = \lambda\,\bar x^Tx. \qquad (2)$$

Since (1) and (2) are equal:

$$(\bar\lambda - \lambda)\,\bar x^Tx = 0.$$

The eigenvector $$x \ne 0$$, so $$\bar x^Tx = \sum_i \lvert x_i\rvert^2 > 0$$. Hence $$\bar\lambda = \lambda$$: the eigenvalue is real. $$\square$$
