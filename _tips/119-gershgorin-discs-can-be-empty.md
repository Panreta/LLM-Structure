---
title: "Gershgorin discs can be empty"
topic: "Linear algebra"
order: 119
type: pdf
file: "assets/tips/119.pdf"
pages: 1
note: "For A = [[1,-0.8],[0.5,0]] the eigenvalues 1/2 ± i·sqrt(0.6)/2 both lie in the first Gershgorin disc, showing that when discs overlap a single disc may contain no eigenvalue."
---

$$A = \begin{bmatrix} 1 & -0.8 \\ 0.5 & 0 \end{bmatrix}$$

Eigenvalues:

$$\det\begin{pmatrix} \lambda - 1 & 0.8 \\ -0.5 & \lambda \end{pmatrix} = 0 \;\Rightarrow\; \lambda_{1,2} = \frac12 \pm \frac{\sqrt{0.6}}{2}.$$

*Note:* the characteristic polynomial is $$\lambda^2 - \lambda + 0.4$$, whose discriminant $$1 - 1.6 = -0.6$$ is negative. So the roots are complex: $$\lambda_{1,2} = \tfrac12 \pm i\,\tfrac{\sqrt{0.6}}{2} \approx 0.5 \pm 0.387i$$. The drawing below places them that way.

Gershgorin discs:

- Row 1: centre $$1$$, radius $$0.8$$.
- Row 2: centre $$0$$, radius $$0.5$$.

<figure class="tip-fig">
<svg viewBox="0 0 480 340" role="img" aria-label="Two Gershgorin discs and two complex eigenvalues, both inside the larger disc">
<line x1="20" y1="170" x2="470" y2="170" stroke="currentColor" stroke-width="1.5"/>
<line x1="130" y1="330" x2="130" y2="10" stroke="currentColor" stroke-width="1.5"/>
<circle cx="310" cy="170" r="144" class="acc" fill="none" stroke="currentColor" stroke-width="2.5"/>
<circle cx="130" cy="170" r="90" class="warm" fill="none" stroke="currentColor" stroke-width="2.5"/>
<circle cx="310" cy="170" r="3" fill="currentColor"/>
<circle cx="130" cy="170" r="3" fill="currentColor"/>
<circle cx="220" cy="100.3" r="5" fill="currentColor"/>
<circle cx="220" cy="239.7" r="5" fill="currentColor"/>
<text x="228" y="96" font-size="15" fill="currentColor">λ₁</text>
<text x="228" y="252" font-size="15" fill="currentColor">λ₂</text>
<text x="314" y="190" font-size="15" fill="currentColor">1</text>
<text x="116" y="190" font-size="15" fill="currentColor">0</text>
<text x="350" y="40" font-size="14" class="acc" fill="currentColor">∣z − 1∣ ≤ 0.8</text>
<text x="24" y="70" font-size="14" class="warm" fill="currentColor">∣z∣ ≤ 0.5</text>
<text x="440" y="190" font-size="14" fill="currentColor">Re</text>
<text x="138" y="22" font-size="14" fill="currentColor">Im</text>
</svg>
<figcaption>Discs ∣z − 1∣ ≤ 0.8 and ∣z∣ ≤ 0.5 overlap. Both eigenvalues 0.5 ± 0.387i lie in the first disc (distance 0.632 from 1) and outside the second (distance 0.632 from 0).</figcaption>
</figure>

(The original sketch is labelled: "The drawing is not very round, please bear with it.")

From this example we see that once the discs intersect, an eigenvalue may not lie in a given disc: here the second disc contains no eigenvalue at all. Gershgorin's theorem only promises that a connected union of $$k$$ discs contains $$k$$ eigenvalues.
