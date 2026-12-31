---
title: "Inverse Laplace transform by residues"
topic: "Analysis tricks"
order: 66
type: image
file: "assets/tips/066.jpg"
note: "Inverts F(s)=1/(s^4+s^2+1) by closing the Bromwich line with a large arc and summing residues of e^{zt}/(z^4+z^2+1), giving f(t)=(1/√3) sin(√3t/2)cosh(t/2) - cos(√3t/2)sinh(t/2)."
---

### Problem

Find $$f(t)$$ given

$$
\mathcal{L}[f(t)] = \frac{1}{s^4+s^2+1} .
$$

### Contour integral

Consider

$$
\oint_C \frac{e^{zt}}{z^4+z^2+1}\,dz \overset{\Delta}{=} \oint_C g(z)\,dz ,
$$

where the closed contour $$C$$ is the vertical line $$L$$ plus the arc $$\Gamma$$ to its left.

<figure class="tip-fig">
<svg viewBox="0 0 480 260" role="img" aria-label="Bromwich contour: a vertical line to the right of the poles closed by a large arc on the left">
<line x1="50" y1="130" x2="390" y2="130" stroke="currentColor" stroke-width="1"/>
<line x1="200" y1="10" x2="200" y2="250" stroke="currentColor" stroke-width="1"/>
<text x="394" y="134" font-size="14" fill="currentColor">Re s</text>
<text x="206" y="20" font-size="14" fill="currentColor">Im s</text>
<path d="M272 34 A120 120 0 1 0 272 226" fill="none" stroke="currentColor" class="warm" stroke-width="2"/>
<line x1="272" y1="226" x2="272" y2="34" stroke="currentColor" class="acc" stroke-width="2"/>
<path d="M266 92 L272 80 L278 92" fill="none" stroke="currentColor" class="acc" stroke-width="2"/>
<text x="280" y="70" font-size="16" fill="currentColor" class="acc">L</text>
<text x="96" y="52" font-size="16" fill="currentColor" class="warm">Γ</text>
<text x="276" y="148" font-size="14" fill="currentColor">a</text>
<text x="230" y="82" font-size="16" text-anchor="middle" fill="currentColor">×</text>
<text x="170" y="82" font-size="16" text-anchor="middle" fill="currentColor">×</text>
<text x="230" y="186" font-size="16" text-anchor="middle" fill="currentColor">×</text>
<text x="170" y="186" font-size="16" text-anchor="middle" fill="currentColor">×</text>
<text x="300" y="212" font-size="14" fill="currentColor">poles ±½ ± i√3/2</text>
</svg>
<figcaption>The line L (Re s = a) closed by the arc Γ on the left encloses all four poles of 1/(s⁴ + s² + 1).</figcaption>
</figure>

Split into partial fractions:

$$
g(z) = \left[\frac{1-z}{(z-\frac12)^2+\frac34} + \frac{1+z}{(z+\frac12)^2+\frac34}\right] e^{zt} .
$$

*Note:* the bracket sums to $$\frac{2}{z^4+z^2+1}$$, so a factor $$\frac12$$ is missing in front. The final answer below is still correct.

### By the residue formula

$$
\begin{aligned}
\frac{1}{2\pi i}\oint_C \frac{e^{zt}\,dz}{z^4+z^2+1}
&= \frac{1}{\sqrt3}\sin\frac{\sqrt3\,t}{2}\cosh\frac{t}{2} \\
&\quad - \cos\frac{\sqrt3\,t}{2}\sinh\frac{t}{2} .
\end{aligned}
$$

### Why this is the inverse transform

(1) The contour integral is $$\int_\Gamma + \int_L$$. As the arc grows, $$\int_\Gamma \to 0$$.

(2) The line part is

$$
\int_L = \int_{a-i\infty}^{a+i\infty} \frac{e^{st}}{s^4+s^2+1}\,ds .
$$

Since

$$
\mathcal{L}^{-1}[F(s)] = \frac{1}{2\pi i}\int_{a-i\infty}^{a+i\infty} F(s)\,e^{st}\,ds ,
$$

the residue sum above is $$f(t)$$:

$$
f(t) = \frac{1}{\sqrt3}\sin\frac{\sqrt3\,t}{2}\cosh\frac{t}{2} - \cos\frac{\sqrt3\,t}{2}\sinh\frac{t}{2} .
$$

*Note:* in the original, both integrals are written with lower limit $$a+i\infty$$; it should be $$a-i\infty$$.
