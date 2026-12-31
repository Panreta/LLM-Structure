---
title: "Abel summation: area as vertical bars"
topic: "Analysis tricks"
order: 28
type: image
file: "assets/tips/028.png"
note: "Shows S = a_1b_1 + ... + a_5b_5 as the area of side-by-side bars of width a_k and height b_k, the starting picture before re-cutting the same area into horizontal strips."
source: "Zhihu video"
---

The starting picture for Abel summation (from a video frame). Take $$b_1 \ge b_2 \ge \dots \ge b_5$$ and draw side-by-side bars: bar $$k$$ has width $$a_k$$ and height $$b_k$$.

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

Cutting the same area into horizontal strips instead (see tip 26) gives the Abel summation formula.
