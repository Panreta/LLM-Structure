---
title: "Recursion-tree bounds for divide-and-conquer"
topic: "Analysis tricks"
order: 41
type: notes
note: "Uses recursion trees to show T(n) = T(n/3) + T(2n/3) + Theta(n) is Theta(n log n), while T(n) = T(n/2) + T(n/3) + Theta(n) is O(n) because level costs shrink geometrically by 5/6."
---

For the problem like $$T(n)=T\left(\frac{n}{3}\right)+T\left(\frac{2n}{3}\right)+\Theta(n)$$:

$$
\begin{aligned}
&T(n)\rightarrow T\left(\frac{n}{3}\right)\rightarrow T\left(\frac{n}{3^{2}}\right)\rightarrow\cdots\rightarrow T(1)\\
&\Rightarrow\ \frac{n}{3^{k}}=1\ \Rightarrow\ k=\log_{3}(n).
\end{aligned}
$$

Set $$k_{T(n/3)}$$ to be the height of the tree when doing expansion by $$T\left(\frac{n}{3}\right)$$.

$$
\begin{aligned}
T(n)&=T\left(\frac{n}{3}\right)+T\left(\frac{2n}{3}\right)+cn\\
&=T\left(\frac{n}{3^{2}}\right)+2T\left(\frac{2n}{9}\right)+T\left(\frac{4}{9}n\right)+c(1+1)n\\
&=T(1)+c\times\underbrace{(1+\cdots+1)}_{k}n\\
&=\Theta(n\log n).
\end{aligned}
$$

Here $$k$$ is the slowest expansion, along the branch written as $$\frac{n}{2}$$: $$\frac{n}{2^{k}}=1$$, $$k=\log_{2}n$$.

For $$T(n)=T\left(\frac{n}{2}\right)+T\left(\frac{n}{3}\right)+\Theta(n)$$:

$$
\begin{aligned}
T(n)&\leqslant T\left(\frac{n}{2}\right)+T\left(\frac{n}{3}\right)+cn\\
&=T\left(\frac{n}{4}\right)+2T\left(\frac{n}{6}\right)+T\left(\frac{n}{9}\right)+c\left(1+\frac{5}{6}\right)n\\
&=(\text{the summation terms of }T)+c\left(1+\frac{5}{6}+\left(\frac{5}{6}\right)^{2}\right)n\\
&=T(1)+c\times\frac{6}{5}n.
\end{aligned}
$$
