---
title: "XOR from bitwise set operations"
topic: "Analysis tricks"
order: 43
type: image
file: "assets/tips/043.jpg"
note: "Treats bis(x,y) (bit set) as union A or B and bic(x,y) (bit clear) as A and not B, and shows x XOR y = (A and not B) or (B and not A) = bis(bic(x,y), bic(y,x))."
---

Two bit operations on words $$x,y$$:

- $$z^{(1)}:=\mathrm{bis}(x,y)$$ (bit set): $$z^{(1)}_i=1$$ if $$y_i=1$$, otherwise $$z^{(1)}_i=x_i$$.
- $$z^{(2)}:=\mathrm{bic}(x,y)$$ (bit clear): $$z^{(2)}_i=0$$ if $$y_i=1$$, otherwise $$z^{(2)}_i=x_i$$.

Think of $$x$$ and $$y$$ as the sets $$A$$ and $$B$$ of positions holding a $$1$$. Then

$$A\cup B\ \hat=\ \mathrm{bis}(x,y),\qquad A\cap\neg B\ \hat=\ \mathrm{bic}(x,y).$$

Now $$\mathrm{XOR}(x,y)=x\wedge y$$ in the notes' notation (the bitwise exclusive or, often written x ^ y), and

$$\begin{aligned}
x\wedge y\ &\hat=\ (A\cup B)-(A\cap B)\\
&=(A\cup B)\cap(\neg A\cup\neg B)\\
&=\big[\varnothing\cup(A\cap\neg B)\big]\cup\big[\varnothing\cup(B\cap\neg A)\big]\\
&=(A\cap\neg B)\cup(B\cap\neg A)\\
&\hat=\ \mathrm{bic}(x,y)\cup\mathrm{bic}(y,x)\\
&\hat=\ \mathrm{bis}\big[\mathrm{bic}(x,y),\,\mathrm{bic}(y,x)\big].
\end{aligned}$$

So XOR can be built from one bis and two bic operations.

<figure class="tip-fig">
<svg viewBox="0 0 480 190" role="img" aria-label="Venn diagram of sets A and B with the symmetric difference shaded">
<path class="soft" fill-rule="evenodd" d="M140,95 a70,70 0 1,0 140,0 a70,70 0 1,0 -140,0 Z M200,95 a70,70 0 1,0 140,0 a70,70 0 1,0 -140,0 Z"/>
<circle cx="210" cy="95" r="70" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="270" cy="95" r="70" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="165" y="100" font-size="16" fill="currentColor" text-anchor="middle">A</text>
<text x="315" y="100" font-size="16" fill="currentColor" text-anchor="middle">B</text>
<text x="240" y="100" font-size="14" fill="currentColor" text-anchor="middle">A∩B</text>
<text class="acc" x="240" y="185" font-size="14" text-anchor="middle">shaded: (A∩¬B) ∪ (B∩¬A) = x XOR y</text>
</svg>
<figcaption>XOR keeps the bits set in exactly one of x and y: the two outer parts of the Venn diagram.</figcaption>
</figure>
