---
title: "Abel summation as stacked rectangles"
topic: "Analysis tricks"
order: 26
type: image
file: "assets/tips/026.png"
note: "Picture of Abel summation: Σ a_k b_k for decreasing b_k is cut into horizontal strips of width A_k = a_1+...+a_k and height b_k - b_{k+1}, so the sum equals Σ A_k (b_k - b_{k+1}) + A_n b_n."
source: "Zhihu video"
---

A picture of Abel summation (from a video frame). With $$b_1 \ge b_2 \ge \dots \ge b_5$$, the sum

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
