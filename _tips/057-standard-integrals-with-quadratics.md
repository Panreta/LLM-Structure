---
title: "Standard integrals with quadratics"
topic: "Analysis tricks"
order: 57
type: image
file: "assets/tips/057.jpg"
note: "Problem-book page listing the standard integrals of 1/(a^2+x^2), 1/(a^2-x^2), x/(a^2 +- x^2), 1/sqrt(a^2-x^2), 1/sqrt(x^2 +- a^2), x/sqrt(a^2 +- x^2), sqrt(a^2-x^2), sqrt(x^2 +- a^2), used after completing the square."
source: "Demidovich problem book with solutions, p. 29"
---

### Worked example

$$
\begin{aligned}
\int \frac{x e^x}{(x+1)^2}\,dx
&= -\int x e^x \, d\!\left(\frac{1}{1+x}\right) \\
&= -\frac{x}{1+x}e^x + \int \frac{1}{1+x}\,e^x (x+1)\,dx \\
&= -\frac{x}{1+x}e^x + e^x + C \\
&= \frac{e^x}{1+x} + C .
\end{aligned}
$$

This is integration by parts with $$u = x e^x$$ and $$v = \frac{1}{1+x}$$, using $$(x e^x)' = e^x(x+1)$$. Glare covers part of the first line in the original; the hidden factor $$(x+1)$$ is read from context.

### Standard formulas

For the next integrals, first bring the quadratic into standard form (complete the square), then use these formulas.

I. $$\displaystyle\int \frac{dx}{a^2+x^2} = \frac{1}{a}\arctan\frac{x}{a} + C \quad (a \ne 0)$$

II. $$\displaystyle\int \frac{dx}{a^2-x^2} = \frac{1}{2a}\ln\left\lvert\frac{a+x}{a-x}\right\rvert + C \quad (a \ne 0)$$

III. $$\displaystyle\int \frac{x\,dx}{a^2 \pm x^2} = \pm\frac{1}{2}\ln\left\lvert a^2 \pm x^2\right\rvert + C$$

IV. $$\displaystyle\int \frac{dx}{\sqrt{a^2-x^2}} = \arcsin\frac{x}{a} + C \quad (a > 0)$$

V. $$\displaystyle\int \frac{dx}{\sqrt{x^2 \pm a^2}} = \ln\left\lvert x + \sqrt{x^2 \pm a^2}\right\rvert + C$$

VI. $$\displaystyle\int \frac{x\,dx}{\sqrt{a^2 \pm x^2}} = \pm\sqrt{a^2 \pm x^2} + C$$

VII.

$$
\begin{aligned}
\int \sqrt{a^2-x^2}\,dx
&= \frac{x}{2}\sqrt{a^2-x^2} \\
&\quad + \frac{a^2}{2}\arcsin\frac{x}{a} + C \quad (a > 0)
\end{aligned}
$$

VIII.

$$
\begin{aligned}
\int \sqrt{x^2 \pm a^2}\,dx
&= \frac{x}{2}\sqrt{x^2 \pm a^2} \\
&\quad \pm \frac{a^2}{2}\ln\left\lvert x + \sqrt{x^2 \pm a^2}\right\rvert + C
\end{aligned}
$$
