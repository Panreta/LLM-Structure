---
title: "Where convolution comes from"
topic: "Higher perspectives"
order: 13
type: pdf
file: "assets/tips/013.pdf"
pages: 1
note: "Shows convolution is the coefficient rule for multiplying generating functions on Z/nZ, so the pmf of X+Y is f_X * g_Y and the z-transforms multiply (M_{X+Y} = M_X M_Y), and points to the group algebra C[G] of a finite group as the general setting."
---

### 1. Introduction of convolution

Take $$f, g$$ on $$\mathbb{Z}/n\mathbb{Z}$$. Define the generating functions

$$F \triangleq \sum_{i=0}^{n-1} a_i f(i), \qquad G \triangleq \sum_{i=1}^{n-1} a_i g(i),$$

with the rule $$a_i a_j = a_{i+j}$$ (indices mod $$n$$). Then

$$\begin{aligned}
F\cdot G = \big(&f(0)g(0) + f(1)g(n-1) \\
&+ \dots + f(n-1)g(1)\big)\,a_0 + \cdots
\end{aligned}$$

Find the coefficient of $$a_r$$:

$$\sum_{y\in \mathbb{Z}/n\mathbb{Z}} f(r-y)\,g(y) \triangleq f * g\,(r),$$

which is the convolution.

*Note:* the sum for $$G$$ is written from $$i=1$$; it should start at $$i=0$$ like $$F$$.

### 2. Sums of random variables

$$X+Y \;\xrightarrow{1}\; f_X * g_Y \;\xrightarrow{2}\; M_X\cdot M_Y$$

**Step 1.** For

$$P(X+Y=r) = P(X=k,\ Y=r-k),$$

if $$X, Y$$ (independent) only take values in $$\mathbb{Z}/n\mathbb{Z}$$, then $$X+Y = r \in \mathbb{Z}/n\mathbb{Z}$$, which is

$$\begin{aligned}
&P(X=0)P(Y=r) + P(X=1)P(Y=r-1) \\
&\quad + \dots + P(X=r)P(Y=0) \\
&\triangleq \sum_{i=0}^{r} P(X=i)\,P(Y=r-i) = f_X * g_Y.
\end{aligned}$$

**Step 2.** Choose $$a_i := z^i$$ in part 1. Then $$F$$ is the z-transform of the pmf of $$X$$, so

$$F\cdot G = M_X(t)\cdot M_Y(t), \qquad M_X(t) = \sum_{i=0}^{n-1} f_X(i)\,z^t,$$

and the coefficient of $$z^t$$ in $$F\cdot G$$ is $$f_X * g_Y(t)$$.

*Note:* in $$M_X$$ the power should be $$z^i$$, not $$z^t$$.

### 3. General setting

Let $$G$$ be a finite group. Denote

$$\mathbb{C}[G] \triangleq \Big\{ \big(\textstyle\sum c_i g_i\big)\big(\sum d_i g_i\big),\ g_i \in G \Big\} \cong \{ f : G \to \mathbb{C} \},$$

where multiplication on the right side is the convolution $$f * g$$.
