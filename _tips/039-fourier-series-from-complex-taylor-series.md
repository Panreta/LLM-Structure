---
title: "Fourier series from complex Taylor series"
topic: "Analysis tricks"
order: 39
type: pdf
file: "assets/tips/039.pdf"
pages: 1
note: "Gets Fourier series from Taylor series in z = e^{i theta}: cos^3 = (1/4)cos 3theta + (3/4)cos theta, Re 1/(1-re^{i theta}) = 1 + sum r^n cos n theta, Im ln(1+e^{i theta}) = theta/2 giving sum 1/n^2 = pi^2/6, and ln(cos theta) = -ln 2 - sum (-1)^n cos(2n theta)/n."
---

### 1. Preliminaries

Fourier series:

$$f(\theta)=\frac{a_0}{2}+\sum_{n=1}^{\infty}\big(a_n\cos n\theta+b_n\sin n\theta\big),$$

$$a_n=\frac1\pi\int_0^{2\pi}f(\theta)\cos n\theta\,d\theta,\qquad b_n=\frac1\pi\int_0^{2\pi}f(\theta)\sin n\theta\,d\theta.$$

Taylor series:

$$f(x)=f(0)+\sum_{n=1}^{\infty}\frac{f^{(n)}(0)}{n!}x^n.$$

**Example.** Find the Fourier series of $$\cos^n\theta$$. Let $$z=e^{i\theta}$$. Then

$$\cos^n\theta=\Big(\frac{z+\bar z}{2}\Big)^n=\frac1{2^n}\sum_{k=0}^{n}\binom nk z^{2k-n}.$$

For $$n=3$$, with $$z=e^{i\theta}$$:

$$\begin{aligned}
\cos^3\theta&=\frac18\Big[z^3+\frac1{z^3}+3\Big(z+\frac1z\Big)\Big]\\
&=\frac14\cos 3\theta+\frac34\cos\theta.
\end{aligned}$$

### 2. Complex functions

Take $$f(z)=\sum_{i=0}^{\infty}a_iz^i$$.

- Fix $$\theta$$: we get a real power series $$f(x)=\sum b_nx^n$$.
- Fix $$r$$: with real $$a_i$$,

$$\begin{aligned}
f(re^{i\theta})&\to a_0+a_1r\cos\theta+\cdots\\
&=\mathrm{Re}\big(a_0+a_1re^{i\theta}+\cdots\big)\\
&=\mathrm{Re}\big[f(re^{i\theta})\big].
\end{aligned}$$

So the real part of a Taylor series in $$z=re^{i\theta}$$ is a Fourier cosine series in $$\theta$$.

**Example 1.**

$$\begin{aligned}
f(z)=\frac1{1-z}&=\frac1{1-re^{i\theta}}
=\frac{1-re^{-i\theta}}{(1-re^{i\theta})(1-re^{-i\theta})}\\
&=\frac{1-r\cos\theta}{1-2r\cos\theta+r^2}+i\,\frac{r\sin\theta}{1-2r\cos\theta+r^2}.
\end{aligned}$$

*Note:* in the middle step the handwriting appears to show $$1+re^{-i\theta}$$; it should be $$1-re^{-i\theta}$$, as the final result uses.

Taking real parts:

$$\begin{aligned}
\mathrm{Re}(f)&=\frac{1-r\cos\theta}{r^2-2r\cos\theta+1}\\
&=1+r\cos\theta+r^2\cos 2\theta+\cdots\\
&=1+\sum_{n=1}^{\infty}r^n\cos n\theta.
\end{aligned}$$

**Example 2.**

$$f(z)=\ln(1+e^{i\theta})=\ln\Big[2\cos\frac\theta2\Big]+i\,\frac\theta2.$$

From $$\ln(1+z)=z-\frac{z^2}{2}+\frac{z^3}{3}-\cdots$$,

$$\mathrm{Im}\big[\ln(1+e^{i\theta})\big]=\sum_{n=1}^{\infty}\frac{(-1)^{n+1}\sin n\theta}{n}=\frac\theta2.$$

Integrate $$\theta=2\sum_{n\ge1}\frac{(-1)^{n+1}\sin n\theta}{n}$$:

$$\int\theta\,d\theta=\frac{\theta^2}{2}=\int_{-\pi}^{\pi}\frac{\theta^2/2}{2\pi}\,d\theta+2\sum_{n=1}^{\infty}\frac{(-1)^n}{n^2}\cos n\theta.$$

In detail: write

$$\frac{\theta^2}{2}=C+2\sum_{n=1}^{\infty}\frac{(-1)^n}{n^2}\cos n\theta.$$

Average over $$[-\pi,\pi]$$; every $$\cos n\theta$$ averages to $$0$$:

$$\frac1{2\pi}\int_{-\pi}^{\pi}\frac{\theta^2}{2}\,d\theta=C=\frac{\pi^2}{6}.$$

Put $$\theta=\pi$$ (and multiply by 2):

$$\pi^2=\frac{\pi^2}{3}+4\sum_{n=1}^{\infty}\frac{(-1)^n(-1)^n}{n^2}
\ \Rightarrow\ \sum_{n=1}^{\infty}\frac1{n^2}=\frac{\pi^2}{6}.$$

For the real part (replace $$\theta$$ by $$2\theta$$):

$$\ln(\cos\theta)=-\ln 2-\sum_{n=1}^{\infty}\frac{(-1)^n}{n}\cos 2n\theta.$$

### Added notes

$$\frac1{1+z}=\frac{1+r\cos\theta+ir\sin\theta}{1+2r\cos\theta+r^2}.$$

*Note:* the sign of the imaginary part should be minus: $$\frac{1}{1+re^{i\theta}}=\frac{1+r\cos\theta-ir\sin\theta}{1+2r\cos\theta+r^2}$$.

Poisson kernel:

$$P_r(\theta)=\frac1{1-z}+\frac{\bar z}{1-\bar z}.$$
