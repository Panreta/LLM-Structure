---
title: "Uncorrelated but not independent"
topic: "Probability"
order: 116
type: image
file: "assets/tips/116.jpg"
note: "Independence implies zero covariance, but X ~ N(0,1) and Y = |X| have Cov(X,Y) = 0 while being dependent."
source: "Course lecture notes"
---

*From lecture notes on covariance and the correlation coefficient.*

**(3)** If $$\rho = 0$$, we say $$X, Y$$ are **uncorrelated**. This holds $$\iff \operatorname{Cov}(X, Y) = 0$$.

If $$X, Y$$ are independent, then they are uncorrelated. Independence is stronger than uncorrelatedness.

*Proof.* By independence,

$$E\big((X - EX)(Y - EY)\big) = E(X - EX)\cdot E(Y - EY) = 0.$$

$$\therefore\ \operatorname{Cov}(X, Y) = 0.$$

**Uncorrelated does not imply independent.** Example:

$$X \sim N(0, 1), \qquad Y = \lvert X\rvert.$$

$$E(XY) = E\big(X\lvert X\rvert\big) = \int_{-\infty}^{\infty} x\lvert x\rvert f(x)\,dx = 0,$$

since the integrand is odd.

$$E(X) = 0,\quad E(Y) > 0,\quad \text{so } EX\cdot EY = 0.$$

$$\operatorname{Cov}(X, Y) = EXY - EX\,EY = 0.$$

But $$X$$ and $$Y$$ are not independent: $$Y$$ is a function of $$X$$.
