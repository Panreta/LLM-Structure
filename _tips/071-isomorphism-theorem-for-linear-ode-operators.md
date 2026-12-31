---
title: "Isomorphism theorem for linear ODE operators"
topic: "Algebra"
order: 71
type: image
file: "assets/tips/071.jpg"
note: "For a linear differential operator L on C^∞(I), C^∞(I)/ker L ≅ Im L, so solutions of L[y]=f are a particular solution plus the kernel."
---

The same idea for differential equations. (A first line, $$\mathcal{L}[f] =$$, is crossed out in the notes.)

Define a differential operator

$$
L[y] \overset{\Delta}{=} f(x, \dots, y^{(n)}) .
$$

For every $$L$$ acting on $$C^\infty(I)$$, where $$I$$ is a region,

$$
C^\infty(I) / \ker(L) \cong \operatorname{Im}(L) .
$$

So solving $$L[y] = g$$ gives a coset: one particular solution plus $$\ker(L)$$, the solutions of $$L[y] = 0$$.

*Note:* the isomorphism theorem needs $$L$$ to be linear; the notes write a general $$f(x, \dots, y^{(n)})$$ and say "for all $$L \in C^\infty(I)$$", meaning $$L$$ acts on $$C^\infty(I)$$.
