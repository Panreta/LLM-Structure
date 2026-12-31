---
title: "Gamma function product and reflection formula"
topic: "Analysis tricks"
order: 36
type: image
file: "assets/tips/036.jpg"
note: "Derives the Weierstrass product 1/Gamma(z) = z e^{gamma z} prod (1+z/n) e^{-z/n} from Gamma(z) = lim n! n^z / (z(z+1)...(z+n)) and concludes the reflection formula Gamma(z)Gamma(1-z) = pi / sin(pi z)."
---

Suppose there is $$\Gamma:\mathbb R\to\mathbb R$$ with $$\Gamma(n+1)=n!$$, extended so that

$$\Gamma(z+1)=z\,\Gamma(z).$$

Then

$$\Gamma(z+n+1)=z(z+1)\cdots(z+n)\,\Gamma(z),$$

so

$$\Gamma(z)=\frac{\Gamma(z+n+1)}{z(z+1)\cdots(z+n)}.$$

As $$n\to\infty$$ we want $$\Gamma(z+n+1)\sim(z+n)!$$, i.e.

$$\Gamma(z)\sim\frac{n!\,(n+1)\cdots(n+z)}{z(z+1)\cdots(z+n)}.$$

For $$z\ll n$$,

$$\lim_{n\to\infty}\frac{(n+1)(n+2)\cdots(n+z)}{n^z}=1,$$

so $$(n+1)\cdots(n+z)\sim n^z$$. Hence

$$\Gamma(z)=\lim_{n\to\infty}\frac{n!}{z(z+1)\cdots(z+n)}\,n^z.\qquad(1)$$

### Weierstrass product

Euler's constant (side note):

$$\gamma\triangleq\sum_{m=1}^{n}\frac1m-\ln n.$$

*Note:* $$\gamma$$ is the limit of this expression as $$n\to\infty$$.

Since

$$\begin{aligned}
n^z=e^{z\ln n}
&=e^{z\left(\ln n-\sum_{m=1}^{n}\frac1m\right)}\,e^{\sum_{m=1}^{n}\frac zm}\\
&\to e^{-\gamma z}\prod_{n=1}^{\infty}e^{\frac zn},
\end{aligned}$$

we get

$$\frac1{\Gamma(z)}=\lim_{n\to\infty}\frac{z(z+1)\cdots(z+n)}{n!}\,e^{\gamma z}\prod_{n=1}^{\infty}e^{-\frac zn},$$

that is,

$$\frac1{\Gamma(z)}=z\,e^{\gamma z}\prod_{n=1}^{\infty}\Big[\Big(1+\frac zn\Big)e^{-\frac zn}\Big].\qquad(2)$$

Notice: for $$z\ne 0$$, $$\Gamma(z)\ne 0$$.

### Reflection formula

Using (2) for $$z$$ and $$-z$$ (the exponentials cancel):

$$\begin{aligned}
\Gamma(z)\Gamma(1-z)&=-z\,\Gamma(z)\Gamma(-z)\\
&=\frac1z\prod_{n=1}^{\infty}\Big(1-\frac{z^2}{n^2}\Big)^{-1}\\
&=\frac1z\cdot\frac{\pi z}{\sin\pi z}.
\end{aligned}$$

Therefore

$$\Gamma(z)\Gamma(1-z)=\frac{\pi}{\sin\pi z}.$$
