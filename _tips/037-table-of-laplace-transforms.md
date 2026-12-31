---
title: "Table of Laplace transforms"
topic: "Analysis tricks"
order: 37
type: pdf
file: "assets/tips/037.pdf"
pages: 1
note: "Printed table of 19 Laplace transform pairs (1, e^{at}, t^n, t^p, sin, cos, sinh, cosh, shifts, step u_c, convolution, delta, derivatives, (-t)^n f) with section references."
source: "Boyce & DiPrima, Elementary Differential Equations, Table 6.2.1 (inferred from section references)"
---

A table of elementary Laplace transforms. Each line reads $$f(t)=\mathcal L^{-1}\{F(s)\}\ \to\ F(s)=\mathcal L\{f(t)\}$$, followed by where it is shown (section numbers of the source textbook).

1. $$1\ \to\ \dfrac1s,\quad s>0$$ (Sec. 6.1, Ex. 4)
2. $$e^{at}\ \to\ \dfrac1{s-a},\quad s>a$$ (Sec. 6.1, Ex. 5)
3. $$t^n$$, $$n$$ a positive integer $$\ \to\ \dfrac{n!}{s^{n+1}},\quad s>0$$ (Sec. 6.1, Prob. 24)
4. $$t^p,\ p>-1\ \to\ \dfrac{\Gamma(p+1)}{s^{p+1}},\quad s>0$$ (Sec. 6.1, Prob. 24)
5. $$\sin(at)\ \to\ \dfrac{a}{s^2+a^2},\quad s>0$$ (Sec. 6.1, Ex. 7)
6. $$\cos(at)\ \to\ \dfrac{s}{s^2+a^2},\quad s>0$$ (Sec. 6.1, Prob. 5)
7. $$\sinh(at)\ \to\ \dfrac{a}{s^2-a^2},\quad s>\lvert a\rvert$$ (Sec. 6.1, Prob. 7)
8. $$\cosh(at)\ \to\ \dfrac{s}{s^2-a^2},\quad s>\lvert a\rvert$$ (Sec. 6.1, Prob. 6)
9. $$e^{at}\sin(bt)\ \to\ \dfrac{b}{(s-a)^2+b^2},\quad s>a$$ (Sec. 6.1, Prob. 10)
10. $$e^{at}\cos(bt)\ \to\ \dfrac{s-a}{(s-a)^2+b^2},\quad s>a$$ (Sec. 6.1, Prob. 11)
11. $$t^ne^{at}$$, $$n$$ a positive integer $$\ \to\ \dfrac{n!}{(s-a)^{n+1}},\quad s>a$$ (Sec. 6.1, Prob. 14)
12. $$u_c(t)=\begin{cases}0,&t<c\\1,&t\ge c\end{cases}\ \to\ \dfrac{e^{-cs}}{s},\quad s>0$$ (Sec. 6.3)
13. $$u_c(t)\,f(t-c)\ \to\ e^{-cs}F(s)$$ (Sec. 6.3)
14. $$e^{ct}f(t)\ \to\ F(s-c)$$ (Sec. 6.3)
15. $$f(ct)\ \to\ \dfrac1c\,F\Big(\dfrac sc\Big),\quad c>0$$ (Sec. 6.3, Prob. 17)
16. $$(f*g)(t)=\int_0^t f(t-\tau)\,g(\tau)\,d\tau\ \to\ F(s)\,G(s)$$ (Sec. 6.6)
17. $$\delta(t-c)\ \to\ e^{-cs}$$ (Sec. 6.5)
18. $$f^{(n)}(t)\ \to\ s^nF(s)-s^{n-1}f(0)-\cdots-f^{(n-1)}(0)$$ (Sec. 6.2, Cor. 6.2.2)
19. $$(-t)^nf(t)\ \to\ F^{(n)}(s)$$ (Sec. 6.2, Prob. 21)

*Note:* the last digit of the reference in line 18 is cut off in the original; "6.2.2" is the likely value.
