---
title: "Jacobi iteration as a Markov chain"
topic: "Differential equations"
order: 11
type: pdf
file: "assets/tips/011.pdf"
pages: 1
note: "Writes the Jacobi iteration for the finite-difference system Au = f as the contraction u^{k+1} = T_J u^k + c (with A = D - L - U, ‖T_J‖ < 1) and reads it as a Markov-chain-like heat exchange whose fixed point Au* = f is the steady temperature distribution."
---

### 1. Jacobi iteration

Take the system $$Au = f$$ from a finite-difference method (FDM). Here $$u$$ is the temperature distribution, independent of $$t$$.

Iteration form: split $$A = D - L - \hat U$$. Then

$$u^{k+1} = D^{-1}(L+\hat U)\,u^k + (L+\hat U)\,f.$$

The limit $$u^*$$ satisfies

$$\begin{aligned}
u^* &= D^{-1}(L+\hat U)\,u^* + (L+\hat U)\,f \\
&\triangleq T_J\,u^* + c,
\end{aligned}$$

and the iteration converges since $$\lVert T_J\rVert < 1$$ (a contraction mapping).

*Note:* in the standard Jacobi iteration the constant term is $$D^{-1}f$$, not $$(L+\hat U)\,f$$.

### 2. Markov chain view

Give an initial temperature distribution $$u^0 \in \mathbb{R}^n$$.

In physics, updating means the "uneven" distribution lets $$u^k_{(i)}$$ change through $$u^k_1, \dots, u^k_n$$ and $$f_i$$.

Finally, $$u^*$$ with $$Au^* = f$$ is the temperature distribution that doesn't change.
