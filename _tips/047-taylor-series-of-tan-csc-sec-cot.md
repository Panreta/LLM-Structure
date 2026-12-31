---
title: "Taylor series of tan, csc, sec, cot"
topic: "Analysis tricks"
order: 47
type: image
file: "assets/tips/047.jpg"
note: "Lists the Maclaurin series of tan x, csc x, sec x, cot x with Bernoulli/Euler-number coefficients, first terms, and radii of convergence."
source: "Zhihu (watermark)"
---

Maclaurin series of four trigonometric functions (a screenshot of a Zhihu post; its heading line is cut off). Here $$B_{2n}$$ are Bernoulli numbers, $$E_{2n}$$ Euler numbers, and $$U_n$$ the up/down (zigzag) numbers.

### tan

$$\begin{aligned}
\tan x&=\sum_{n=0}^{\infty}\frac{U_{2n+1}}{(2n+1)!}x^{2n+1}\\
&=\sum_{n=1}^{\infty}\frac{(-1)^{n-1}2^{2n}(2^{2n}-1)B_{2n}}{(2n)!}x^{2n-1}\\
&=x+\frac13x^3+\frac2{15}x^5+\frac{17}{315}x^7+\cdots
\end{aligned}$$

for $$\lvert x\rvert<\frac\pi2$$.

### csc

$$\begin{aligned}
\csc x&=\sum_{n=0}^{\infty}\frac{(-1)^{n+1}2(2^{2n-1}-1)B_{2n}}{(2n)!}x^{2n-1}\\
&=x^{-1}+\frac16x+\frac7{360}x^3+\frac{31}{15120}x^5+\cdots
\end{aligned}$$

for $$0<\lvert x\rvert<\pi$$.

### sec

$$\begin{aligned}
\sec x&=\sum_{n=0}^{\infty}\frac{U_{2n}}{(2n)!}x^{2n}=\sum_{n=0}^{\infty}\frac{(-1)^nE_{2n}}{(2n)!}x^{2n}\\
&=1+\frac12x^2+\frac5{24}x^4+\frac{61}{720}x^6+\cdots
\end{aligned}$$

for $$\lvert x\rvert<\frac\pi2$$.

### cot

$$\begin{aligned}
\cot x&=\sum_{n=0}^{\infty}\frac{(-1)^n2^{2n}B_{2n}}{(2n)!}x^{2n-1}\\
&=x^{-1}-\frac13x-\frac1{45}x^3-\frac2{945}x^5-\cdots
\end{aligned}$$

for $$0<\lvert x\rvert<\pi$$.

The radius of convergence is the distance to the nearest pole: $$\frac\pi2$$ for tan and sec, $$\pi$$ for csc and cot.
