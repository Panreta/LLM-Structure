---
title: "Taylor formula by repeated integration by parts"
topic: "Analysis tricks"
order: 40
type: image
file: "assets/tips/040.jpg"
note: "Writes f(x) = f(a) + integral of f'(t) dt and integrates by parts with d(t-x) repeatedly to get Taylor's formula with integral remainder (1/n!) integral_a^x (x-t)^n f^{(n+1)}(t) dt."
---

Start from the fundamental theorem of calculus, and write $$dt$$ as $$d(t-x)$$ (here $$x$$ is fixed):

$$\begin{aligned}
f(x)&=f(a)+\int_a^x f'(t)\,dt\\
&=f(a)+\int_a^x f'(t)\,d(t-x).
\end{aligned}$$

Integrate by parts:

$$\begin{aligned}
f(x)&=f(a)+\big[f'(t)(t-x)\big]_a^x-\int_a^x (t-x)f''(t)\,dt\\
&=f(a)+f'(a)(x-a)-\int_a^x f''(t)\,d\frac{(t-x)^2}{2}.
\end{aligned}$$

Repeat the same step on the last integral, each time moving one more power of $$(t-x)$$ into the differential.

By this technique:

$$f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}(x-a)^k+\frac1{n!}\int_a^x (x-t)^n f^{(n+1)}(t)\,dt.$$
