---
title: "Stirling's formula and random-walk recurrence"
topic: "Analysis tricks"
order: 38
type: image
file: "assets/tips/038.png"
note: "Video screenshot of a blackboard: Stirling n! ~ (n/e)^n sqrt(2 pi n), from ln n! ~ integral of ln x, used to show sum C(2k,k) p^k (1-p)^k ~ sum (4p(1-p))^k / sqrt(pi k), so the 1D random walk is recurrent only when p = 1/2."
source: "Bilibili video BV1V44y1z7yi, P15 (lecture on Markov chains)"
---

Blackboard from a lecture on Markov chains (Bilibili video BV1V44y1z7yi, part 15).

### Criterion for recurrence

$$\sum_{n=0}^{\infty}P_{ii}(n)=\begin{cases}\infty,&\text{recurrent}\\<\infty,&\text{non-recurrent}\end{cases}$$

### Random walk in 1D

From each integer, step right with probability $$p$$ and left with probability $$1-p$$.

<figure class="tip-fig">
<svg viewBox="0 0 480 130" role="img" aria-label="Number line with a walker at 0 stepping right with probability p and left with probability 1 minus p">
<line x1="40" y1="90" x2="445" y2="90" stroke="currentColor" stroke-width="1.5"/>
<polyline points="437,85 445,90 437,95" fill="none" stroke="currentColor" stroke-width="1.5"/>
<g stroke="currentColor" stroke-width="1.5">
<line x1="60" y1="84" x2="60" y2="96"/><line x1="120" y1="84" x2="120" y2="96"/><line x1="180" y1="84" x2="180" y2="96"/><line x1="240" y1="84" x2="240" y2="96"/><line x1="300" y1="84" x2="300" y2="96"/><line x1="360" y1="84" x2="360" y2="96"/><line x1="420" y1="84" x2="420" y2="96"/>
</g>
<g font-size="14" fill="currentColor" text-anchor="middle">
<text x="60" y="116">−3</text><text x="120" y="116">−2</text><text x="180" y="116">−1</text><text x="240" y="116">0</text><text x="300" y="116">1</text><text x="360" y="116">2</text><text x="420" y="116">3</text>
</g>
<circle class="acc soft" cx="240" cy="90" r="6" stroke-width="2"/>
<path class="acc" d="M244,82 Q270,40 296,82" fill="none" stroke-width="2"/>
<polyline class="acc" points="288,78 296,82 295,73" fill="none" stroke-width="2"/>
<path class="warm" d="M236,82 Q210,40 184,82" fill="none" stroke-width="2"/>
<polyline class="warm" points="192,78 184,82 185,73" fill="none" stroke-width="2"/>
<text class="acc" x="270" y="40" font-size="15" text-anchor="middle">p</text>
<text class="warm" x="210" y="40" font-size="15" text-anchor="middle">1 − p</text>
</svg>
<figcaption>The walker at 0 moves to 1 with probability p and to −1 with probability 1 − p.</figcaption>
</figure>

The walk can only return to $$0$$ after an even number of steps:

$$P_{00}(n)=\begin{cases}0,&n=2k-1\\\binom{2k}{k}p^k(1-p)^k,&n=2k\end{cases}$$

So

$$\begin{aligned}
\sum_{n=0}^{\infty}P_{00}(n)&=\sum_{k=0}^{\infty}\binom{2k}{k}p^k(1-p)^k\\
&=\sum_{k=0}^{\infty}\frac{(2k)!}{k!\,k!}\,p^k(1-p)^k.
\end{aligned}$$

### Stirling's formula

$$n!\sim\Big(\frac ne\Big)^n\sqrt{2\pi n}.$$

Why the main part holds:

$$\begin{aligned}
n!&=\exp(\ln n!)=\exp\Big(\sum_{k=1}^{n}\ln k\Big)\\
&\approx\exp\Big(\int_1^n\ln x\,dx\Big)=\exp\big(n(\ln n-1)\big).
\end{aligned}$$

(The board highlights $$\sqrt{2\pi n}$$ as the extra factor this rough estimate misses.)

### Apply it

$$\begin{aligned}
\frac{(2k)!}{k!\,k!}\,p^k(1-p)^k
&\sim\frac{\big(\frac{2k}{e}\big)^{2k}\sqrt{2\pi\cdot 2k}}{\big(\frac ke\big)^k\sqrt{2\pi k}\,\big(\frac ke\big)^k\sqrt{2\pi k}}\,p^k(1-p)^k\\
&\sim\frac{\big(4p(1-p)\big)^k}{\sqrt k}.
\end{aligned}$$

*Note:* the exact constant is $$\frac{(4p(1-p))^k}{\sqrt{\pi k}}$$; the board drops the $$\sqrt\pi$$, which does not change convergence.

Since $$0\le 4p(1-p)\le 1$$, with equality only at $$p=\frac12$$:

- if $$p=\frac12$$, the terms are like $$\frac1{\sqrt k}$$, the sum diverges, and the walk is recurrent;
- if $$p\ne\frac12$$, the terms decay geometrically, the sum converges, and the walk is not recurrent.

A side remark on the board compares with $$\frac1{k\ln k}$$ [rest unreadable].
