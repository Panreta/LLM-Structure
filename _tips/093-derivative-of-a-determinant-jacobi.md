---
title: "Derivative of a determinant (Jacobi)"
topic: "Machine learning"
order: 93
type: notes
note: "Using the cofactor expansion, d det A/dt = det A · Tr(A^{-1} dA/dt)."
---

# Determinant Derivative

Consider $$\lvert A\rvert := \det A(t)$$, where $$A(t)\in\mathbb{R}^{n\times n}$$ depends on $$t\in\mathbb{R}^{+}$$. We want $$\frac{d\lvert A\rvert}{dt}$$.

Observation: $$\lvert A(a_{ij}+\varepsilon)\rvert-\lvert A\rvert=\varepsilon C_{ij}$$, where

- $$A(i,j)$$ is $$A$$ with row $$i$$ and column $$j$$ deleted, and $$M_{ij}:=\lvert A(i,j)\rvert$$ is the $$(i,j)$$-minor;
- $$C_{ij}:=(-1)^{i+j}M_{ij}$$ is the cofactor of $$A$$.

So

$$\frac{\partial\lvert A\rvert}{\partial a_{ij}}=C_{ij}.$$

Then

$$
\begin{aligned}
\frac{d\lvert A\rvert}{dt}
&=\sum_{i,j\in[n]}\frac{\partial\lvert A\rvert}{\partial a_{ij}}\frac{da_{ij}}{dt}\quad(\text{total derivative})\\
&=\lvert A\rvert\sum_{i,j\in[n]}\frac{C_{ij}}{\lvert A\rvert}\frac{da_{ij}}{dt}\\
&=\lvert A\rvert\sum_{i,j\in[n]}\left(A^{-1}\right)_{ji}\left(\frac{dA}{dt}\right)_{ij}\\
&=\lvert A\rvert\,\mathrm{Tr}\left(A^{-1}\frac{dA}{dt}\right).
\end{aligned}
$$

The third line uses $$A^{-1}=\frac{C^{T}}{\lvert A\rvert}$$; the last uses the product rule $$C=AB\Rightarrow c_{ij}=\sum_{k=1}^{n}a_{ik}b_{kj}$$.
