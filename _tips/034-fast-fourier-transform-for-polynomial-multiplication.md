---
title: "Fast Fourier transform for polynomial multiplication"
topic: "Analysis tricks"
order: 34
type: pdf
file: "assets/tips/034.pdf"
pages: 2
note: "Explains FFT: multiply polynomials in point representation, evaluate at roots of unity w_n^k by splitting f(x)=f1(x^2)+x f2(x^2) so f(w^k) and f(w^{k+n/2}) share work, giving O(n log n), then starts the inverse DFT via the Vandermonde matrix and sum of roots of unity."
---

### 1. Question

Take two polynomials in coefficient representation:

$$f(x)=\sum_{i=0}^{n} a_i x^i,\qquad g(x)=\sum_{i=0}^{n} b_i x^i.$$

By definition

$$fg(x)=\Big(\sum_{i=0}^{n} a_i x^i\Big)\Big(\sum_{i=0}^{n} b_i x^i\Big),$$

which costs $$O(n\times n)$$. We want to cut the complexity to $$O(n\log n)$$.

### 2. Preliminaries

**Two representations.**

1. $$\sum_{i=0}^{n} a_i x^i \to (a_0,\dots,a_n)$$ is the coefficient (polynomial) representation.
2. $$\{(x_0,f(x_0)),\dots,(x_n,f(x_n))\}$$ is the point representation.

For $$f,g$$: if

$$\begin{aligned}
T(f)&=\{(x_0,f(x_0)),\dots,(x_n,f(x_n))\},\\
T(g)&=\{(x_0,g(x_0)),\dots,(x_n,g(x_n))\},
\end{aligned}$$

then

$$T(fg)=\{(x_0,f(x_0)g(x_0)),\dots,(x_n,f(x_n)g(x_n))\}.$$

Side note: this is $$O(n)$$, since the point representation only needs $$n$$ multiplications.

**Roots of unity.** Let

$$w_n^{k}=\cos\frac{2\pi k}{n}+i\sin\frac{2\pi k}{n},$$

a solution of $$z^n=1$$. Observe $$w_n^0=w_n^n=1$$.

Properties:

1. $$w_{rn}^{rk}=w_n^{k}$$.
2. $$w_n^{k+n/2}=-w_n^{k}$$.
3. $$\overline{w_n^{k}}=w_n^{n-k}$$.

### 3. FFT

**Split into even and odd parts.**

$$\begin{aligned}
f(x)&=(a_0+a_2x^2+\dots+a_{n-2}x^{n-2})\\
&\quad+(a_1x+a_3x^3+\dots+a_{n-1}x^{n-1})\\
&\triangleq f_1(x^2)+x\,f_2(x^2).
\end{aligned}$$

Set $$x=w_n^k$$ with $$k<\frac n2$$:

$$\begin{aligned}
f(w_n^k)&=f_1(w_n^{2k})+w_n^k f_2(w_n^{2k})\\
&=f_1(w_{n/2}^{k})+w_n^k f_2(w_{n/2}^{k}).\qquad(1)
\end{aligned}$$

Set $$x=w_n^{k+n/2}$$ with $$k<\frac n2$$:

$$\begin{aligned}
f(w_n^{k+n/2})&=f_1(w_n^{2k}\,w_n^{n})-w_n^k f_2(w_n^{2k}\,w_n^{n})\\
&=f_1(w_{n/2}^{k})-w_n^k f_2(w_{n/2}^{k}).\qquad(2)
\end{aligned}$$

So once we know $$f_1(w_{n/2}^k)$$ and $$f_2(w_{n/2}^k)$$, we get both (1) and (2).

Iterate down to the bottom level, where $$f_1(w_1^k)=f_2(w_1^k)=1$$.

*Note:* at the bottom level each $$f_1, f_2$$ is a constant polynomial, so its value is that coefficient, not $$1$$ (only the point $$w_1^k=1$$ equals $$1$$).

Getting $$f(w_n^k)$$ and $$f(w_n^{k+n/2})$$ takes $$O(\log n)$$ levels; doing it for all $$n$$ points gives $$O(n)\cdot O(\log n)=O(n\log n)$$.

### 4. Point representation back to coefficient representation

We need the IDFT. First write the DFT as a matrix, with $$y_i=f(w_n^i)$$:

$$\begin{pmatrix}
1&1&1&\cdots&1\\
1&(w_n^1)^1&(w_n^1)^2&\cdots&(w_n^1)^{n-1}\\
\vdots&&&&\vdots\\
1&(w_n^{n-1})^1&(w_n^{n-1})^2&\cdots&(w_n^{n-1})^{n-1}
\end{pmatrix}
\begin{pmatrix}a_0\\a_1\\\vdots\\a_{n-1}\end{pmatrix}
=\begin{pmatrix}y_0\\y_1\\\vdots\\y_{n-1}\end{pmatrix}$$

Use

$$x^n-1=(x-1)(x^{n-1}+\dots+1).$$

If $$x=1$$, then $$x^{n-1}+\dots+1=n$$. (The other case, $$x\ne 1$$ a root of unity, is left blank in the original; there the sum is $$0$$.)

Row $$i$$ of the conjugate matrix times column $$j$$:

$$\begin{aligned}
&\big(1,(w_n^{n-i})^1,\dots,(w_n^{n-i})^{n-1}\big)
\begin{pmatrix}1\\(w_n^j)^1\\\vdots\\(w_n^j)^{n-1}\end{pmatrix}\\
&\quad=\sum_{k=0}^{n-1}(w_n^{n-i})^k(w_n^j)^k.
\end{aligned}$$

The notes stop here.
