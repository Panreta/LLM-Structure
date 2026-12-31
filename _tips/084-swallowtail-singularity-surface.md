---
title: "Swallowtail singularity surface"
topic: "Data visualization"
order: 84
type: pdf
file: "assets/tips/084.pdf"
pages: 1
note: "A 3D rendering of a swallowtail surface showing its two cuspidal edges meeting at a point and the double-point curve."
source: "Course figures on swallowtail singularities"
---

*A 3D computer rendering with no text or formula.*

What it shows:

- One swallowtail point, drawn as a black dot.
- Two cuspidal edges leave the dot to the upper right; along them the surface has sharp folds.
- A long sheet extends to the left and ends in a curved, arched edge.
- A dark curve runs down and to the right from the dot. It is the self-intersection curve, where two sheets pass through each other.

The standard model is the set

$$\{(a, b, c) : x^4 + ax^2 + bx + c \text{ has a repeated root}\}.$$

With the repeated root called $$t$$:

$$b = -4t^3 - 2at, \qquad c = 3t^4 + at^2.$$

A flat slice gives a faithful 2D picture. For fixed $$a < 0$$ the slice is a curve with two cusps and one self-crossing. The figure below is the slice $$a = -2$$, so $$b = 4t - 4t^3$$ and $$c = 3t^4 - 2t^2$$ (computed from these formulas).

<figure class="tip-fig">
<svg viewBox="0 0 480 330" role="img" aria-label="Slice a equals minus 2 of the swallowtail: a curve with two cusps and a self-crossing">
<line x1="30" y1="275" x2="460" y2="275" stroke="currentColor" stroke-width="1" opacity="0.5"/>
<line x1="240" y1="325" x2="240" y2="8" stroke="currentColor" stroke-width="1" opacity="0.5"/>
<text x="448" y="295" font-size="15" fill="currentColor">b</text>
<text x="248" y="20" font-size="15" fill="currentColor">c</text>
<path d="M403.2 14.8 L371.5 47.6 L341.6 77.8 L313.6 105.5 L287.4 130.8 L262.8 154.0 L240.0 175.0 L218.8 194.0 L199.2 211.1 L181.2 226.5 L164.8 240.2 L149.8 252.3 L136.2 262.9 L124.1 272.1 L113.3 280.1 L103.8 286.9 L95.6 292.6 L88.7 297.2 L82.9 301.0 L78.3 303.8 L74.8 305.9 L72.4 307.3 L71.0 308.1 L70.6 308.3 L71.2 308.0 L72.7 307.3 L75.0 306.2 L78.2 304.9 L82.1 303.2 L86.8 301.3 L92.2 299.3 L98.2 297.2 L104.9 295.0 L112.1 292.8 L119.9 290.6 L128.2 288.4 L136.9 286.3 L146.0 284.4 L155.5 282.5 L165.4 280.8 L175.5 279.3 L185.9 278.1 L196.4 277.0 L207.2 276.1 L218.1 275.5 L229.0 275.1 L240.0 275.0 L251.0 275.1 L261.9 275.5 L272.8 276.1 L283.6 277.0 L294.1 278.1 L304.5 279.3 L314.6 280.8 L324.5 282.5 L334.0 284.4 L343.1 286.3 L351.8 288.4 L360.1 290.6 L367.9 292.8 L375.1 295.0 L381.8 297.2 L387.8 299.3 L393.2 301.3 L397.9 303.2 L401.8 304.9 L405.0 306.2 L407.3 307.3 L408.8 308.0 L409.4 308.3 L409.0 308.1 L407.6 307.3 L405.2 305.9 L401.7 303.8 L397.1 301.0 L391.3 297.2 L384.4 292.6 L376.2 286.9 L366.7 280.1 L355.9 272.1 L343.8 262.9 L330.2 252.3 L315.2 240.2 L298.8 226.5 L280.8 211.1 L261.2 194.0 L240.0 175.0 L217.2 154.0 L192.6 130.8 L166.4 105.5 L138.4 77.8 L108.5 47.6 L76.8 14.8" fill="none" class="acc" stroke="currentColor" stroke-width="2.5"/>
<circle cx="70.6" cy="308.3" r="4" fill="currentColor"/>
<circle cx="409.4" cy="308.3" r="4" fill="currentColor"/>
<circle cx="240" cy="175" r="4" fill="currentColor"/>
<text x="20" y="326" font-size="14" fill="currentColor">cusp</text>
<text x="420" y="326" font-size="14" fill="currentColor">cusp</text>
<text x="250" y="180" font-size="14" fill="currentColor">crossing (0, 1)</text>
<text x="300" y="60" font-size="14" class="acc" fill="currentColor">b = 4t − 4t³</text>
<text x="300" y="80" font-size="14" class="acc" fill="currentColor">c = 3t⁴ − 2t²</text>
</svg>
<figcaption>Slice a = −2 of the swallowtail. Cusps at t = ±1/√3, i.e. (±8/(3√3), −1/3); self-crossing at t = ±1, i.e. (0, 1).</figcaption>
</figure>

Inside the small triangle the quartic has four real roots. Above the crossing, between the two upper branches, it has none. Everywhere else it has two. As $$a$$ rises to $$0$$ the triangle shrinks to the swallowtail point; for $$a > 0$$ the slice is a smooth curve. Stacking the slices gives the 3D surface in the rendering: the cusps trace the two cuspidal edges, and the crossing traces the self-intersection curve.
