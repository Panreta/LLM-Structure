---
title: "Abel summation, step by step"
topic: "Analysis tricks"
order: 26
type: image
note: "One story: a sum of products drawn as an area, re-cut into strips, written as algebra, read as discrete integration by parts, and used to prove Abel's theorem for power series."
source: "Steps 1–3: Zhihu video. Step 5: Stein and Shakarchi, Complex Analysis, Ch. 1, Ex. 14–15"
---

### Step 1. The sum as an area

Take $$b_1 \ge b_2 \ge \dots \ge b_5$$ and draw side-by-side bars: bar $$k$$ has width $$a_k$$ and height $$b_k$$.

<figure class="tip-fig">
<svg viewBox="0 0 480 355" role="img" aria-label="Five side-by-side bars of widths a1 to a5 and decreasing heights b1 to b5">
<g fill="none" stroke="currentColor" stroke-width="1.6">
<rect x="20" y="10" width="73" height="314"/>
<rect x="93" y="64" width="55" height="260"/>
<rect x="148" y="136" width="90" height="188"/>
<rect x="238" y="221" width="91" height="103"/>
<rect x="329" y="279" width="55" height="45"/>
</g>
<g class="warm" stroke="currentColor" stroke-width="2.5">
<line x1="20" y1="10" x2="20" y2="324"/><line x1="93" y1="64" x2="93" y2="324"/>
<line x1="148" y1="136" x2="148" y2="324"/><line x1="238" y1="221" x2="238" y2="324"/>
<line x1="329" y1="279" x2="329" y2="324"/>
</g>
<g font-size="15" fill="currentColor">
<text x="30" y="170">b₁</text><text x="102" y="200">b₂</text><text x="157" y="235">b₃</text>
<text x="247" y="275">b₄</text><text x="337" y="306">b₅</text>
<text x="48" y="344">a₁</text><text x="112" y="344">a₂</text><text x="185" y="344">a₃</text>
<text x="276" y="344">a₄</text><text x="348" y="344">a₅</text>
</g>
</svg>
<figcaption>Bar k has width aₖ and height bₖ, so the total area is S.</figcaption>
</figure>

The total area of the bars is

$$S = a_1b_1 + a_2b_2 + a_3b_3 + a_4b_4 + a_5b_5.$$

Next, cut the same area the other way.

[Original picture](assets/tips/028.png)

### Step 2. Re-cut the area into horizontal strips

With $$b_1 \ge b_2 \ge \dots \ge b_5$$, the sum

$$S = a_1b_1 + a_2b_2 + a_3b_3 + a_4b_4 + a_5b_5$$

is an area that can be cut into horizontal strips.

<figure class="tip-fig">
<svg viewBox="0 0 480 340" role="img" aria-label="Staircase of five stacked horizontal strips; strip k has width a1 plus up to ak and height b_k minus b_(k+1), the last one height b5">
<g fill="none" stroke="currentColor" stroke-width="1.6">
<rect x="20" y="10" width="73" height="54"/>
<rect x="20" y="64" width="128" height="72"/>
<rect x="20" y="136" width="218" height="85"/>
<rect x="20" y="221" width="309" height="58"/>
<rect x="20" y="279" width="364" height="45"/>
</g>
<g class="warm" stroke="currentColor" stroke-width="2.5">
<line x1="20" y1="10" x2="93" y2="10"/><line x1="20" y1="64" x2="148" y2="64"/>
<line x1="20" y1="136" x2="238" y2="136"/><line x1="20" y1="221" x2="329" y2="221"/>
<line x1="20" y1="279" x2="384" y2="279"/>
</g>
<g font-size="14" fill="currentColor">
<text x="45" y="42">a₁</text>
<text x="50" y="104">a₁ + a₂</text>
<text x="80" y="183">a₁ + a₂ + a₃</text>
<text x="100" y="255">a₁ + a₂ + a₃ + a₄</text>
<text x="120" y="307">a₁ + a₂ + a₃ + a₄ + a₅</text>
<text x="100" y="42">b₁ − b₂</text>
<text x="155" y="104">b₂ − b₃</text>
<text x="245" y="183">b₃ − b₄</text>
<text x="336" y="255">b₄ − b₅</text>
<text x="391" y="307">b₅</text>
</g>
</svg>
<figcaption>Strip k has width a₁ + … + aₖ and height bₖ − bₖ₊₁; the bottom strip has height b₅.</figcaption>
</figure>

Write $$A_k = a_1 + \dots + a_k$$. Strip $$k$$ has width $$A_k$$ and height $$b_k - b_{k+1}$$, and the bottom strip has height $$b_5$$. Adding the strips:

$$\begin{aligned}
S = {}&A_1(b_1 - b_2) + A_2(b_2 - b_3) + A_3(b_3 - b_4) \\
&+ A_4(b_4 - b_5) + A_5 b_5.
\end{aligned}$$

In general, $$\sum_{k=1}^n a_kb_k = \sum_{k=1}^{n-1} A_k(b_k - b_{k+1}) + A_nb_n$$.

[Original picture](assets/tips/026.png)

### Step 3. The same thing in algebra

Let $$A_k = a_1 + \dots + a_k$$, so $$a_1 = A_1$$ and $$a_k = A_k - A_{k-1}$$.

$$\begin{aligned}
&a_1b_1 + a_2b_2 + \dots + a_nb_n \\
&= A_1b_1 + (A_2 - A_1)b_2 + (A_3 - A_2)b_3 \\
&\qquad + \dots + (A_n - A_{n-1})b_n
\end{aligned}$$

Move $$A_1$$ together:

$$\begin{aligned}
&= A_1(b_1 - b_2) + A_2b_2 + (A_3 - A_2)b_3 \\
&\qquad + \dots + (A_n - A_{n-1})b_n
\end{aligned}$$

Then $$A_2$$:

$$\begin{aligned}
&= A_1(b_1 - b_2) + A_2(b_2 - b_3) + A_3b_3 \\
&\qquad + \dots + (A_n - A_{n-1})b_n \\
&= \cdots
\end{aligned}$$

and so on, until

$$\begin{aligned}
&= A_1(b_1 - b_2) + A_2(b_2 - b_3) + A_3(b_3 - b_4) + \cdots \\
&\qquad + A_{n-1}(b_{n-1} - b_n) + A_nb_n.
\end{aligned}$$

[Original picture](assets/tips/027.png)

### Step 4. Discrete integration by parts

Abel summation seen as discrete integration by parts. Write $$B_k = b_1 + \dots + b_k$$.


#### Regrouping

$$\begin{aligned}
\sum_{i=1}^n a_nb_n &= (a_1 - a_2)b_1 + a_2(b_1 + b_2) + a_3b_3 + \cdots \\
&= (a_1 - a_2)b_1 + (a_2 - a_3)(b_1 + b_2) \\
&\qquad + a_3B_3 + a_4b_4 + \dots + a_nb_n \\
&= -\sum_{i=1}^{n-1}(a_i + a_{i+1})B_i + a_nB_n.
\end{aligned}$$

*Note:* the last line should read $$-\sum_{i=1}^{n-1}(a_{i+1} - a_i)B_i + a_nB_n$$ (a difference, not a sum); the left side should be $$\sum_{i=1}^n a_ib_i$$.

#### Compare with integration by parts

$$\begin{aligned}
\int_0^M f(x)g(x)\,dx &= \int f(x)\,dG(x) \\
&= f(x)G(x) - \int G(x)\,df(x).
\end{aligned}$$

Take $$f(x_i) = a_i$$ and $$g(x_i) = b_i$$. Then the integral becomes $$\sum a_ib_i$$, $$fG$$ becomes $$a_nB_n$$, and $$\int G\,df$$ becomes a sum:

$$\sum a_ib_i = a_nB_n - \sum B_i(a_i - a_{i-1}).$$

*Note:* to match the regrouping above, the last sum is $$\sum_{i=1}^{n-1} B_i(a_{i+1} - a_i)$$.

[Original picture](assets/tips/029.jpg)

### Step 5. Payoff: Abel's theorem for power series

#### The exercise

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

#### Proof of Abel's theorem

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

[Original PDF](assets/tips/030.pdf)
