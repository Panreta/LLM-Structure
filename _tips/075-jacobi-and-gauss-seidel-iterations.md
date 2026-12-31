---
title: "Jacobi and Gauss-Seidel iterations"
topic: "Numerical analysis"
order: 75
type: pdf
file: "assets/tips/075.pdf"
pages: 1
note: "Gives the Jacobi (T=D^{-1}(L+U)) and Gauss-Seidel (T=(D-L)^{-1}U) iterations x^k=Tx^{k-1}+c, which converge iff ρ(T)<1, with error bounds ‖x-x^k‖≤‖T‖^k‖x-x^0‖ and ≤‖T‖^k/(1-‖T‖)‖x^1-x^0‖."
---

### 1. Jacobi's method

Solve $$Ax = b$$. Row $$i$$ reads

$$
a_{ii}x_i = b_i - \sum_{j=1,\, j\ne i}^{n} a_{ij}x_j, \quad i \in [1, n].
$$

So the update is

$$
x_i^{(k+1)} = \Big(b_i - \sum_{j=1,\, j\ne i}^{n} a_{ij}x_j^{(k)}\Big)\Big/ a_{ii} .
$$

Matrix version: split $$A = D - L - U$$ (diagonal, minus strictly lower, minus strictly upper). Then

$$
x^{k} = Tx^{k-1} + c, \qquad T = D^{-1}(L+U), \quad c = D^{-1}b .
$$

### 2. Gauss–Seidel iteration

Use the new values as soon as they are ready:

$$
x_i^{(k+1)} = \Big[b_i - \sum_{j=1}^{i-1} a_{ij}x_j^{(k+1)} - \sum_{j=i+1}^{n} a_{ij}x_j^{(k)}\Big]\Big/ a_{ii} .
$$

Matrix version:

$$
T = (D-L)^{-1}U, \qquad c = (D-L)^{-1}b .
$$

### 3. Convergence

Theorem: $$x^{k} = Tx^{k-1} + c$$ converges (for every start) $$\iff \rho(T) < 1$$.

Theorem (error bounds), with $$x$$ the exact solution:

(1)

$$
\lVert x - x^{k}\rVert \le \lVert T\rVert^{k}\,\lVert x - x^{0}\rVert ,
$$

by repeating

$$
\lVert x - x^{k}\rVert = \lVert Tx - Tx^{k-1}\rVert \le \lVert T\rVert\,\lVert x - x^{k-1}\rVert .
$$

(2)

$$
\begin{aligned}
\lVert x^{k} - x^{m}\rVert &\le \sum_{t=m}^{k-1} \lVert x^{t+1} - x^{t}\rVert \\
&\le \sum_{t=m}^{k-1} \lVert T\rVert^{t}\,\lVert x^{1} - x^{0}\rVert \\
&\le \frac{\lVert T\rVert^{k}}{1 - \lVert T\rVert}\,\lVert x^{1} - x^{0}\rVert .
\end{aligned}
$$

*Note:* with the sum starting at $$t = m$$, the last bound should have $$\lVert T\rVert^{m}$$, not $$\lVert T\rVert^{k}$$; it also needs $$\lVert T\rVert < 1$$. Letting $$k \to \infty$$ then gives $$\lVert x - x^{m}\rVert \le \frac{\lVert T\rVert^{m}}{1-\lVert T\rVert}\lVert x^1 - x^0\rVert$$.
