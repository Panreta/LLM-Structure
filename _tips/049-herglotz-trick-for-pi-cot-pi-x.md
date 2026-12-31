---
title: "Herglotz trick for pi cot(pi x)"
topic: "Analysis tricks"
order: 49
type: pdf
file: "assets/tips/049.pdf"
pages: 2
note: "Proves pi cot(pi x) = 1/x + sum (1/(x+n) + 1/(x-n)) by the Herglotz trick (both sides satisfy f(x/2)+f((x+1)/2) = 2f(x)), integrates to sin(pi x) = pi x prod (1 - x^2/n^2), reads off sum 1/n^2 = pi^2/6 and sum 1/n^4 = pi^4/90 from the series of x cot x, and notes doubly periodic functions (Jacobi)."
---

### How to find a periodic function

Idea: sum a function over all integer shifts. Consider

$$g(x)=\sum_{n=1}^{\infty}(x-n)+x+\sum_{n=1}^{\infty}(x+n),\qquad g(x+1)=g(x).$$

*Note:* this $$g$$ diverges; it only shows the idea. The terms must decay for the sum to make sense, as in $$f$$ below.

So take

$$f(x)=\sum_{n=1}^{\infty}\frac1{x-n}+\frac1x+\sum_{n=1}^{\infty}\frac1{x+n},\qquad f(x+1)=f(x).$$

(The two sums are taken together, pairing $$n$$ with $$-n$$.)

**1.** $$f(x)$$ is continuous for $$x\notin\mathbb Z$$. Pairing terms gives $$\frac{2x}{x^2-n^2}$$, and since $$2n-1>x^2$$ for large $$n$$,

$$\frac1{n^2-x^2}<\frac1{(n-1)^2},$$

so the series for $$f(x)$$ converges uniformly.

**2. Herglotz trick.** Set

$$f_N(x)=\sum_{n=-N}^{N}\frac1{x+n},\qquad f(x)\leftarrow f_N.$$

Then

$$f_N\Big(\frac x2\Big)+f_N\Big(\frac{x+1}{2}\Big)=2f_{2N}(x)+\frac{2}{x+2N+1}.$$

Letting $$N\to\infty$$:

$$f\Big(\frac x2\Big)+f\Big(\frac{x+1}{2}\Big)=2f(x).$$

The function $$h(x)=\pi\cot(\pi x)$$ satisfies the same relation:

$$h\Big(\frac x2\Big)+h\Big(\frac{x+1}{2}\Big)=2h(x).$$

**Want to show $$f=h$$.** Set $$m(x)\triangleq f(x)-h(x)$$.

1. $$m(x+1)=m(x)$$.
2. By Taylor expansion of $$\cot$$,
$$\lim_{x\to0}m(x)=\lim_{x\to0}\Big(\frac1x-\pi\cot(\pi x)\Big)=0,$$
so by step 1, $$m(n)=0$$ for $$n\in\mathbb Z$$ (and $$m$$ is continuous everywhere).
3. Let $$x_m=\arg\max_{x\in[0,1]}m(x)$$. Then
$$m\Big(\frac{x_m}{2}\Big)+m\Big(\frac{x_m+1}{2}\Big)=2m(x_m).$$
Neither term exceeds the maximum, so
$$m\Big(\frac{x_m}{2}\Big)=m\Big(\frac{x_m+1}{2}\Big)=m(x_m).$$
Repeating,
$$m(x_m)=m\Big(\frac{x_m}{2}\Big)=\cdots=m\Big(\frac{x_m}{2^n}\Big)\xrightarrow{n\to\infty}m(0)=0.$$
So $$\max_x m(x)=0$$, and $$m(x)=0$$.

*Note:* to conclude $$m=0$$ one also needs $$\min m=0$$, which follows the same way (apply the argument to $$-m$$).

Hence

$$\boxed{\pi\cot\pi x=\frac1x+\sum_{n=1}^{\infty}\Big(\frac1{x+n}+\frac1{x-n}\Big)}$$

### Product for sine

Integrate both sides in $$x$$:

$$\ln\sin\pi x=\ln x+\sum_{n=1}^{\infty}\ln\Big(\frac{x^2}{n^2}-1\Big)+C.$$

*Note:* the term should be $$\ln\big(1-\frac{x^2}{n^2}\big)$$ (the constant $$\ln\frac1{n^2}$$ from each term is absorbed); the next line uses the correct form.

$$\Rightarrow\ \sin\pi x=\pi x\prod_{n=1}^{\infty}\Big(1-\frac{x^2}{n^2}\Big).$$

For the constant: write $$\frac{\sin\pi x}{kx}=\prod_{n=1}^{\infty}\big(1-\frac{x^2}{n^2}\big)$$ and let $$x\to0$$, which gives $$k=\pi$$.

So $$\sin\pi x$$ is a periodic function with $$T=1$$, hence $$\cot\pi x$$ has $$T=1$$. By Fourier series, we can find periodic functions.

*Note:* $$\sin\pi x$$ has period $$2$$; it is $$\cot\pi x$$ (and $$\lvert\sin\pi x\rvert$$) that has period $$1$$.

### Remark 1: sums of $$1/n^{2k}$$

From the cotangent series (with $$x$$ in place of $$\pi x$$):

$$\begin{aligned}
x\cot x&=1-2\sum_{n=1}^{\infty}\frac{x^2}{n^2\pi^2-x^2}\\
&=1-2\sum_{n=1}^{\infty}\sum_{k=1}^{\infty}\Big(\frac{x}{\pi n}\Big)^{2k}\\
&=1-2\sum_{k=1}^{\infty}\Big(\frac1{\pi^{2k}}\sum_{n=1}^{\infty}\frac1{n^{2k}}\Big)x^{2k},
\end{aligned}$$

using $$\frac{x^2}{n^2\pi^2-x^2}=\frac{x^2}{n^2\pi^2}\cdot\frac1{1-(x/\pi n)^2}$$.

By the Taylor series of $$x\cot x$$ we can find $$\sum\frac1{n^{2k}}$$. For example,

$$x\cot x=1-\frac{x^2}{3}-\frac{x^4}{45}-\frac{2x^6}{945}-\cdots,\quad 0<\lvert x\rvert<\pi.$$

Matching $$x^2$$:

$$-\frac13=-\frac2{\pi^2}\sum_{n=1}^{\infty}\frac1{n^2}\ \Rightarrow\ \sum_{n=1}^{\infty}\frac1{n^2}=\frac{\pi^2}{6}.$$

Matching $$x^4$$:

$$-\frac1{45}=-\frac2{\pi^4}\sum_{n=1}^{\infty}\frac1{n^4}\ \Rightarrow\ \sum_{n=1}^{\infty}\frac1{n^4}=\frac{\pi^4}{90}.$$

### Remark 2: Jacobi's theorem

A (non-constant, single-valued) complex function has at most 2 independent periods $$T_1,T_2$$, with $$\frac{T_1}{T_2}\notin\mathbb R$$. Example (the Weierstrass function):

$$p(x)=\frac1{x^2}+\sum_{(m,m')\ne(0,0)}\Big[\frac1{(x-2m\omega-2m'\omega')^2}-\frac1{(2m\omega+2m'\omega')^2}\Big],$$

$$\begin{cases}p(x+2\omega)=p(x)\\p(x+2\omega')=p(x)\end{cases}$$
