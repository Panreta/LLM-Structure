---
title: "Overlapping linear pieces as disjoint pieces"
topic: "Machine learning"
order: 96
type: notes
note: "Asks whether a sum of linear pieces on overlapping intervals can always be rewritten as pieces on disjoint intervals, with the example 2x on [1,9] plus 3x on [5,13] becoming 2x, 5x, 3x on [1,5], [5,9], [9,13]."
---

# Representation of ReLU to be a linear approximation

Do we always have

$$
\begin{aligned}
\sum_{i=0}^{N}\mathrm{ReLU}_i(x)&=\sum_{p(i)=0}^{M}\mathrm{ReLU}_{p(i)}(x),\\
\mathrm{ReLU}_i&:D_i\to\mathbb{R},
\end{aligned}
$$

with the $$D_{p_i}$$ mutually disjoint, in the network learning procedure?

Example: $$f_1(x)=2x,\ x\in[1,9]$$; $$f_2(x)=3x,\ x\in[5,13]$$. Then

$$
\begin{aligned}
f_{p(1)}(x)&=2x,\quad x\in[1,5];\\
f_{p(2)}(x)&=5x,\quad x\in[5,9];\\
f_{p(3)}(x)&=3x,\quad x\in[9,13].
\end{aligned}
$$
