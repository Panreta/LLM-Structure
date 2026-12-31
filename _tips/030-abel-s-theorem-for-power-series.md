---
title: "Abel's theorem for power series"
topic: "Analysis tricks"
order: 30
type: pdf
file: "assets/tips/030.pdf"
pages: 2
note: "Proves that if Σ a_n converges to S then Σ r^n a_n → S as r → 1⁻, by summation by parts Σ r^n a_n = (1-r)Σ r^k S_k and splitting (1-r)Σ r^k (S_k - S) into a finite head and a small tail."
source: "page 2 is a photo of Stein and Shakarchi, Complex Analysis, Chapter 1 exercises 14-16"
---

### The exercise

From the Chapter 1 exercises of Stein and Shakarchi, *Complex Analysis* (page 2 of the original is a photo of this page):

- **Exercise 14 (summation by parts).** For finite sequences $$\{a_n\}_{n=1}^N$$, $$\{b_n\}_{n=1}^N$$ with partial sums $$B_k = \sum_{n=1}^k b_n$$ and $$B_0 = 0$$:
  $$\begin{aligned}
  \sum_{n=M}^N a_nb_n = {}&a_NB_N - a_MB_{M-1} \\
  &- \sum_{n=M}^{N-1}(a_{n+1} - a_n)B_n.
  \end{aligned}$$
- **Exercise 15 (Abel's theorem).** If $$\sum_{n=1}^\infty a_n$$ converges, then
  $$\lim_{r\to 1,\ r<1} \sum_{n=1}^\infty r^na_n = \sum_{n=1}^\infty a_n.$$
  Hint: sum by parts. So a convergent series is Abel summable with the same limit.
- Exercise 16 (radius of convergence of $$\sum a_nz^n$$ for $$a_n = (\log n)^2$$, $$n!$$, $$\frac{n^2}{4^n + 3n}$$) is also on the page but not worked.

A margin note beside Exercise 15 reads: $$k \to \infty$$, $$\lvert S_k - S\rvert < \varepsilon$$.

### Proof of Abel's theorem

Let

$$S_k = \sum_{n=1}^k a_n, \qquad S = \sum_{n=1}^\infty a_n.$$

Sum by parts:

$$\begin{aligned}
\sum_{n=1}^\infty r^na_n &= \lim_{n\to\infty}\sum_{k=1}^n r^ka_k \\
&= \lim_{n\to\infty}\sum_{k=1}^n r^k(S_k - S_{k-1}) \\
&= \lim_{n\to\infty}\Big[r^nS_n + \sum_{k=1}^{n-1}\big(r^kS_k - r^{k+1}S_k\big)\Big] \\
&= \lim_{n\to\infty}\Big[r^nS_n + (1-r)\sum_{k=1}^{n-1} r^kS_k\Big] \\
&= (1-r)\sum_{k=1}^\infty r^kS_k. \qquad (1)
\end{aligned}$$

For every $$\varepsilon > 0$$, take $$N \in \mathbb{N}$$ such that $$\lvert S - S_k\rvert < \frac{\varepsilon}{2}$$ for $$k > N$$. Then there is $$\delta > 0$$ such that for $$0 < 1 - r < \delta$$:

$$\Big\lvert (1-r)\sum_{k=1}^N r^k(S_k - S)\Big\rvert < \frac{\varepsilon}{2}. \qquad (2)$$

Also

$$\sum_{k=1}^\infty r^k = \frac{1}{1-r}. \qquad (3)$$

Now:

$$\begin{aligned}
&\Big\lvert \sum_{n=1}^\infty r^na_n - \sum_{n=1}^\infty a_n\Big\rvert \\
&\overset{(1)}{=} \Big\lvert (1-r)\sum_{k=1}^\infty r^kS_k - S\Big\rvert \\
&\overset{(3)}{=} \Big\lvert (1-r)\sum_{k=1}^\infty r^kS_k - (1-r)\sum_{k=1}^\infty r^kS\Big\rvert \\
&= \Big\lvert (1-r)\sum_{k=1}^\infty r^k(S_k - S)\Big\rvert \\
&\le \Big\lvert (1-r)\sum_{k=1}^N r^k(S - S_k)\Big\rvert \\
&\quad + \Big\lvert (1-r)\sum_{k=N+1}^\infty r^k(S - S_k)\Big\rvert \\
&\overset{(2)}{<} \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.
\end{aligned}$$

*Note:* in (3), $$\sum_{k=1}^\infty r^k = \frac{r}{1-r}$$; the sum from $$k=0$$ is $$\frac{1}{1-r}$$. The step still works by starting the sums at $$k=0$$ (with $$S_0 = 0$$), or by noting the extra factor $$r \to 1$$. The tail bound uses $$(1-r)\sum_{k>N} r^k \le 1$$.
