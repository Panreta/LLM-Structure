---
title: "Rayleigh quotient bounds and SVD"
topic: "Linear algebra"
order: 120
type: pdf
file: "assets/tips/120.pdf"
pages: 2
note: "For symmetric A the max and min of x^T A x on the unit sphere are the largest and smallest eigenvalues (example: max/min xy on an ellipse), then the SVD A = U Sigma V^T is built from eigenvectors of A^T A with u_i = A v_i / sigma_i."
---

### Constrained optimization (p. 441)

From the examples given, we find that optimization has something to do with eigenvalues and with the boundary.

**Theorem 1.** Let $$A^T = A$$ and let $$\lambda$$ be an eigenvalue of $$A$$. Then

$$m = \min\{x^TAx : \lVert x\rVert = 1\} \le \lambda \le M = \max\{x^TAx : \lVert x\rVert = 1\}.$$

*Proof.* For a unit eigenvector $$x$$: $$x^TAx = \lambda x^Tx = \lambda$$. Since $$m \le x^TAx \le M$$, we get $$m \le \lambda \le M$$.

**Theorem 2.** Let $$A^T = A$$, with $$M, m$$ as in Theorem 1. Then $$M$$ is the greatest eigenvalue and $$m$$ the least.

*Proof.* Take orthogonal $$P$$ with $$A = PDP^{-1}$$. Then $$x^TAx = y^TDy$$ where $$x = Py$$. Also $$\lVert x\rVert = \lVert Py\rVert = \lVert y\rVert$$ for all $$y$$. In particular $$\lVert y\rVert = 1 \iff \lVert x\rVert = 1$$.

WLOG (3 by 3): $$D = \operatorname{diag}(a, b, c)$$ with $$a \ge b \ge c$$, and $$y = (y_1, y_2, y_3)$$. Then

$$y^TDy = ay_1^2 + by_2^2 + cy_3^2 \le a(y_1^2 + y_2^2 + y_3^2) = a,$$

$$\begin{aligned}
M &= \max\{x^TAx : \lVert x\rVert = 1\} \\
&= \max\{y^TDy : \lVert y\rVert = 1\} \le a.
\end{aligned}$$

Since $$y = (1, 0, 0)^T$$ gives $$y^TDy = a$$, we get $$M = a$$. (The notes write "$$y^TDy = a \iff y = (1, 0, 0)^T$$"; only the direction $$\Leftarrow$$ is needed, and $$\Rightarrow$$ fails when $$a = b$$.) The case of $$m$$ is the same with $$c$$.

**Example.** Find the max and min of $$xy$$ on the ellipse $$4x^2 + 9y^2 = 36$$.

Put $$x_1 = x/3$$, $$x_2 = y/2$$; the constraint becomes $$x_1^2 + x_2^2 = 1$$. Then $$xy = (3x_1)(2x_2) = 6x_1x_2$$. So we need the max and min of $$6x_1x_2$$ subject to $$x^Tx = 1$$, $$x = (x_1, x_2)^T$$.

Note: $$6x_1x_2 = x^TAx$$ with $$A = \begin{pmatrix} 0 & 3 \\ 3 & 0 \end{pmatrix}$$, so $$\lambda_{1,2} = \pm 3$$, with unit eigenvectors

$$\begin{pmatrix} 1/\sqrt2 \\ 1/\sqrt2 \end{pmatrix}, \qquad \begin{pmatrix} -1/\sqrt2 \\ 1/\sqrt2 \end{pmatrix}.$$

So $$\max xy = 3$$ and $$\min xy = -3$$, reached at $$(x, y) = (3/\sqrt2, \sqrt2)$$ and $$(-3/\sqrt2, \sqrt2)$$ (and their negatives).

### Singular value decomposition

Let $$A \in M_{m\times n}(K)$$ and let $$\{v_1, \dots, v_n\}$$ be an orthonormal basis of $$\mathbb{R}^n$$ made of eigenvectors of $$A^TA$$, with $$v_k \leftrightarrow \lambda_k$$. For $$1 \le i \le n$$:

$$\lVert Av_i\rVert^2 = (Av_i)^TAv_i = v_i^TA^TAv_i = \lambda_i.$$

So the eigenvalues of $$A^TA$$ are all non-negative (margin note).

**Definition.** The singular values of $$A$$ are $$\sigma_i = \sqrt{\lambda_i}$$, $$i \in [\![1, n]\!]$$.

**Theorem (SVD).** Let $$A \in M_{m\times n}(K)$$ with $$\operatorname{rank} A = r$$. There is

$$\Sigma = \begin{pmatrix} D & 0 \\ 0 & 0 \end{pmatrix} \in M_{m\times n}(K), \quad D = \operatorname{diag}(\sigma_1, \dots, \sigma_r),$$

with $$\sigma_1 \ge \dots \ge \sigma_r > 0$$, and there are $$U \in O_m(K)$$, $$V \in O_n(K)$$ such that

$$A = U\Sigma V^T.$$

*Proof.*

1. The $$v_k$$ are eigenvectors of $$A^TA$$ (eigenvalues $$\lambda_k$$, ordered decreasingly). Then $$\{Av_1, \dots, Av_r\}$$ is an orthogonal basis of $$\operatorname{Col}A$$.
2. Set $$u_i = \dfrac{Av_i}{\lVert Av_i\rVert} = \dfrac{Av_i}{\sigma_i}$$, so $$Av_i = \sigma_iu_i$$ for $$i \in [\![1, r]\!]$$.
3. Extend $$\{u_1, \dots, u_r\}$$ to an orthonormal basis $$\{u_1, \dots, u_m\}$$ of $$\mathbb{R}^m$$ (needed when $$r < m$$).
4. Let $$U = [u_1, \dots, u_m]$$ and $$V = [v_1, \dots, v_n]$$.

$$\begin{aligned}
AV &= [Av_1, \dots, Av_r, 0, \dots, 0] \\
&= [\sigma_1u_1, \dots, \sigma_ru_r, 0, \dots, 0],
\end{aligned}$$

$$U\Sigma = [u_1, \dots, u_m]\,\Sigma = [\sigma_1u_1, \dots, \sigma_ru_r, 0, \dots, 0].$$

So $$U\Sigma = AV$$, hence $$A = U\Sigma V^{-1} = U\Sigma V^T$$. $$\square$$

<figure class="tip-fig">
<svg viewBox="0 0 480 260" role="img" aria-label="Unit circle with two perpendicular image vectors A v1 and A vk">
<line x1="110" y1="130" x2="370" y2="130" stroke="currentColor" stroke-width="1.5"/>
<line x1="240" y1="250" x2="240" y2="10" stroke="currentColor" stroke-width="1.5"/>
<circle cx="240" cy="130" r="100" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="240" y1="130" x2="311" y2="59" class="acc" stroke="currentColor" stroke-width="2.5"/>
<polygon points="316,54 302,58 312,68" class="acc" fill="currentColor"/>
<line x1="240" y1="130" x2="189" y2="79" class="warm" stroke="currentColor" stroke-width="2.5"/>
<polygon points="184,74 188,88 198,78" class="warm" fill="currentColor"/>
<path d="M254 116 L240 102 L226 116" fill="none" stroke="currentColor" stroke-width="1"/>
<text x="318" y="48" font-size="15" class="acc" fill="currentColor">Av₁</text>
<text x="150" y="68" font-size="15" class="warm" fill="currentColor">Av_k</text>
</svg>
<figcaption>Sketch from the margin: the images Av₁, …, Av_r of the orthonormal eigenvectors are mutually orthogonal.</figcaption>
</figure>

**Finding an SVD:**

1. Compute $$A^TA$$, its eigenvalues $$\lambda_i$$ and unit eigenvectors $$v_i$$; this gives $$\sigma_i$$ and $$D$$.
2. From $$A$$: $$u_i = Av_i/\sigma_i$$.

Margin note: counting the non-zero singular values is a reliable way to find the rank of $$A$$.
