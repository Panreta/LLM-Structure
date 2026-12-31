---
title: "Projection onto a line matrix"
topic: "Linear algebra"
order: 122
type: image
file: "assets/tips/122.png"
note: "Projecting b onto the line of a gives p = a a^T b / a^T a, so P = a a^T / a^T a has rank 1, P^T = P and P^2 = P."
---

*Translated from a short web excerpt.*

Start with **projection**. Suppose we have a line determined by a vector $$a$$, and another vector $$b$$. We want to project $$b$$ onto $$a$$ and get $$p$$.

<figure class="tip-fig">
<svg viewBox="0 0 480 240" role="img" aria-label="Vector b projected onto the line through a, with foot p and a right angle">
<line x1="30" y1="150" x2="460" y2="150" stroke="currentColor" stroke-width="1" opacity="0.6"/>
<line x1="240" y1="230" x2="240" y2="10" stroke="currentColor" stroke-width="1" opacity="0.6"/>
<line x1="20" y1="205" x2="460" y2="95" stroke="currentColor" stroke-width="1.5"/>
<line x1="240" y1="150" x2="392" y2="112" class="acc" stroke="currentColor" stroke-width="2.5"/>
<polygon points="402,109.5 389,106 392,118" class="acc" fill="currentColor"/>
<line x1="240" y1="150" x2="335" y2="36" stroke="currentColor" stroke-width="2.5"/>
<polygon points="340,30 327,35 336,43" fill="currentColor"/>
<line x1="340" y1="30" x2="362.4" y2="119.4" class="warm" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<path d="M372.1 117.0 L369.7 107.3 L360.0 109.7" fill="none" stroke="currentColor" stroke-width="1"/>
<circle cx="362.4" cy="119.4" r="4" fill="currentColor"/>
<text x="330" y="22" font-size="16" fill="currentColor">b</text>
<text x="408" y="106" font-size="16" class="acc" fill="currentColor">a</text>
<text x="356" y="140" font-size="16" fill="currentColor">p</text>
<text x="356" y="70" font-size="15" class="warm" fill="currentColor">e = b − p</text>
</svg>
<figcaption>p is the foot of the perpendicular from b to the line through a; e = b − p is perpendicular to a (drawn for a = (4, 1), b = (1, 1.2)).</figcaption>
</figure>

To find $$p$$ with linear algebra: $$p$$ lies on the line of $$a$$, so $$p = xa$$. Define $$e = b - p$$ (from $$p$$ to $$b$$). Then $$a \perp e$$, so

$$\begin{aligned}
a^T(b - xa) &= 0 \\
x\,a^Ta &= a^Tb \\
x &= \frac{a^Tb}{a^Ta}.
\end{aligned}$$

This gives $$p = ax = a\,\dfrac{a^Tb}{a^Ta}$$. Next, write the projection as a **projection matrix**: $$p = Pb$$ where $$P$$ is a matrix. Then

$$p = ax = \frac{aa^Tb}{a^Ta}, \qquad P = \frac{aa^T}{a^Ta}.$$

The three key properties:

1. $$\operatorname{Rank}(P) = 1$$. Look at the column space of $$P = \dfrac{aa^T}{a^Ta}$$: the denominator is a scalar, and every column of the numerator is a multiple of $$a$$. So the rank is 1. Any vector $$b$$ times $$P$$ lands on the line of $$a$$: $$Pb$$ lives in the column space of $$P$$, which is exactly that line.
2. $$P^T = P$$, because
$$P^T = \Big(\frac{aa^T}{a^Ta}\Big)^T = \frac{(aa^T)^T}{a^Ta} = \frac{aa^T}{a^Ta} = P.$$
3. $$P^2 = P$$, because
$$P^2 = \frac{aa^T}{a^Ta}\cdot\frac{aa^T}{a^Ta} = \frac{a(a^Ta)a^T}{(a^Ta)\,a^Ta} = \frac{aa^T}{a^Ta} = P.$$
So projecting again changes nothing, however many times you apply it.
