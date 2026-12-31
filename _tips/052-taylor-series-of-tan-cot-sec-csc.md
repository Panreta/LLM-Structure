---
title: "Taylor series of tan, cot, sec, csc"
topic: "Analysis tricks"
order: 52
type: image
file: "assets/tips/052.jpg"
note: "Paper excerpt giving z/(e^z - 1) = sum B_n z^n / n! and the Taylor series of tan, cot, sec, csc in terms of Bernoulli and Euler numbers."
source: "Cezar Lupu and Derek Orr, paper on the Clausen acceleration formula and zeta(3)"
---

An excerpt from a paper by Cezar Lupu and Derek Orr (shared on Zhihu). It recalls the generating function of the Bernoulli numbers and the Taylor series of four trigonometric functions.

### Bernoulli numbers

$$\frac{z}{e^z-1}=\sum_{n=0}^{\infty}\frac{B_n}{n!}z^n,\qquad\lvert z\rvert<2\pi.$$

### Context (condensed)

- An elementary proof of Euler's formula for $$\zeta(2n)$$ (their formula (1)) exists, and de Amo, Carrillo and Sanchez gave another proof using the Taylor series of $$\tan$$ and Fubini's theorem.
- The authors use similar ideas for other functions to give a new proof of the Clausen acceleration formula, and apply it to fast series for Apéry's constant $$\zeta(3)$$.
- The Taylor series of $$\sec$$ and $$\csc$$, with other integration techniques, give rational series involving $$\zeta(2n)$$ and binomial coefficients; some special cases are known series for $$\pi$$.

(Key words: Riemann zeta function, Clausen integral, rational zeta series, Apéry's constant. MSC 2010: 41A58, 41A60, 40B99.)

### The four series

Here $$E_n$$ are the Euler numbers and $$B_n$$ the Bernoulli numbers.

$$\tan x=\sum_{n=1}^{\infty}\frac{(-1)^{n-1}2^{2n}(2^{2n}-1)B_{2n}}{(2n)!}x^{2n-1},\quad\lvert x\rvert<\frac\pi2\qquad(2)$$

$$\cot x=\sum_{n=0}^{\infty}\frac{(-1)^n2^{2n}B_{2n}}{(2n)!}x^{2n-1},\quad\lvert x\rvert<\pi\qquad(3)$$

$$\sec x=\sum_{n=0}^{\infty}\frac{(-1)^nE_{2n}}{(2n)!}x^{2n},\quad\lvert x\rvert<\frac\pi2\qquad(4)$$

$$\csc x=\sum_{n=0}^{\infty}\frac{(-1)^{n+1}2(2^{2n-1}-1)B_{2n}}{(2n)!}x^{2n-1},\quad\lvert x\rvert<\pi\qquad(5)$$

*Note:* $$\cot x$$ and $$\csc x$$ have a pole at $$0$$ (the $$n=0$$ term is $$x^{-1}$$), so the range there is really $$0<\lvert x\rvert<\pi$$.
