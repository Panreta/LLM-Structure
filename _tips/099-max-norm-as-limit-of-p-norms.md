---
title: "Max norm as limit of p-norms"
topic: "Machine learning"
order: 99
type: notes
note: "Factoring out the largest entry shows that (sum |x_i|^p)^{1/p} tends to max |x_i| as p goes to infinity."
---

# Max norm

Set $$\max_{i\in[n]}\lvert x_i\rvert=\lvert x_M\rvert$$. Then

$$
\begin{aligned}
\lVert x\rVert_p&:=\left(\lvert x_1\rvert^{p}+\cdots+\lvert x_n\rvert^{p}\right)^{\frac1p}\\
&=\lvert x_M\rvert\left(\frac{\lvert x_1\rvert^{p}}{\lvert x_M\rvert^{p}}+\cdots+\frac{\lvert x_n\rvert^{p}}{\lvert x_M\rvert^{p}}+1\right)^{\frac1p}.
\end{aligned}
$$

As $$p\to\infty$$: for every $$i\in[n]\setminus\{M\}$$, $$\left\lvert\frac{x_i}{x_M}\right\rvert<1$$, so

$$
\begin{aligned}
\lVert x\rVert_\infty&=\lim_{p\to\infty}\left(\lvert x_1\rvert^{p}+\cdots+\lvert x_n\rvert^{p}\right)^{\frac1p}\\
&=\lvert x_M\rvert\lim_{p\to\infty}\left(1+\frac{\lvert x_1\rvert^{p}}{\lvert x_M\rvert^{p}}+\cdots+\frac{\lvert x_n\rvert^{p}}{\lvert x_M\rvert^{p}}\right)^{\frac1p}\\
&=\lvert x_M\rvert.
\end{aligned}
$$
