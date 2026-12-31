---
title: "Products of cosines and sines"
topic: "Analysis tricks"
order: 55
type: image
file: "assets/tips/055.jpg"
note: "Textbook page factoring x^{2m}+1 over R and deriving prod_{k=1}^m cos(k pi/(2m+1)) = 1/2^m and prod_{k=1}^{m-1} sin(k pi/(2m)) = sqrt(m)/2^{m-1}."
---

A page from a Chinese textbook on factoring $$x^n+1$$ over $$\mathbb R$$, translated. Here $$w_j$$ are the roots of $$x^n=-1$$. The two results marked in red on the page are (17) and (18).

### Case 1: $$n=2m+1$$ (end of the case)

$$\begin{aligned}
x^{2m+1}+1&=\Big(x^2-2x\cos\frac{\pi}{2m+1}+1\Big)\cdots\\
&\quad\cdot\Big(x^2-2x\cos\frac{(2m-1)\pi}{2m+1}+1\Big)(x+1)\\
&=(x+1)\prod_{k=1}^{m}\Big(x^2-2x\cos\frac{(2k-1)\pi}{2m+1}+1\Big).\quad(15)
\end{aligned}$$

(Glare hides part of the first factor in the photo.)

### Case 2: $$n=2m$$

In $$\mathbb R[x]$$ the standard factorization of $$x^{2m}+1$$ is

$$\begin{aligned}
x^{2m}+1&=(x-w_0)(x-w_{2m-1})\cdots(x-w_{m-2})(x-w_{m+1})\\
&\quad\cdot(x-w_{m-1})(x-w_m)\\
&=\Big(x^2-2x\cos\frac{\pi}{2m}+1\Big)\cdots\Big(x^2-2x\cos\frac{(2m-3)\pi}{2m}+1\Big)\\
&\quad\cdot\Big(x^2-2x\cos\frac{(2m-1)\pi}{2m}+1\Big)\\
&=\prod_{k=1}^{m}\Big(x^2-2x\cos\frac{(2k-1)\pi}{2m}+1\Big).\quad(16)
\end{aligned}$$

### Example 3

Prove:

$$\cos\frac{\pi}{2m+1}\cos\frac{2\pi}{2m+1}\cdots\cos\frac{m\pi}{2m+1}=\frac1{2^m}.\qquad(17)$$

**Proof.** In formula (12) of Example 1 (the factorization of $$x^{2m+1}-1$$), substitute $$x=-1$$:

$$-2=-2\prod_{k=1}^{m}\Big(2+2\cos\frac{2k\pi}{2m+1}\Big).$$

Hence

$$\frac1{2^m}=\prod_{k=1}^{m}\Big(1+\cos\frac{2k\pi}{2m+1}\Big)=\prod_{k=1}^{m}2\cos^2\frac{k\pi}{2m+1}.$$

From this,

$$\frac1{2^m}=\prod_{k=1}^{m}\cos\frac{k\pi}{2m+1}.\qquad\blacksquare$$

(All the cosines are positive, since $$\frac{k\pi}{2m+1}<\frac\pi2$$.)

### Example 4

Prove:

$$\sin\frac{\pi}{2m}\sin\frac{2\pi}{2m}\cdots\sin\frac{(m-1)\pi}{2m}=\frac{\sqrt m}{2^{m-1}}.\qquad(18)$$

**Proof.** From formula (13) of Example 1 and

$$x^{2m}-1=(x^2-1)\big(x^{2(m-1)}+x^{2(m-2)}+\cdots+x^4+x^2+1\big),$$

we get

$$\begin{aligned}
&x^{2(m-1)}+x^{2(m-2)}+\cdots+x^4+x^2+1\\
&\quad=\prod_{k=1}^{m-1}\Big(x^2-2x\cos\frac{k\pi}{m}+1\Big).
\end{aligned}$$

The photo ends here. (The usual finish: put $$x=1$$ to get $$m=\prod_{k=1}^{m-1}\big(2-2\cos\frac{k\pi}{m}\big)=\prod_{k=1}^{m-1}4\sin^2\frac{k\pi}{2m}$$, then take square roots.)
