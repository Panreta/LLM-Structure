---
title: "LP dual conversion table"
topic: "Optimization"
order: 25
type: image
file: "assets/tips/025.png"
note: "A template for writing the dual of a linear program: a max problem becomes a min problem, the constraint matrix is transposed, objective and right-hand side swap, and each ≤/≥/= constraint maps to a variable sign (and each variable sign to a constraint) by the stated sign rules."
---

A template for writing the dual of a linear program (translated from an online diagram). The left side is a maximization; the right side is a minimization.

Primal (maximize):

$$\begin{aligned}
\max\ & Z = c_1x_1 + c_2x_2 + c_3x_3 \\
\text{s.t. } & a_{11}x_1 + a_{12}x_2 + a_{13}x_3 \le b_1 \\
& a_{21}x_1 + a_{22}x_2 + a_{23}x_3 \ge b_2 \\
& a_{31}x_1 + a_{32}x_2 + a_{33}x_3 = b_3 \\
& x_1 \ge 0,\ x_2 \le 0,\ x_3 \text{ free}
\end{aligned}$$

Dual (minimize):

$$\begin{aligned}
\min\ & W = b_1y_1 + b_2y_2 + b_3y_3 \\
\text{s.t. } & a_{11}y_1 + a_{21}y_2 + a_{31}y_3 \ge c_1 \\
& a_{12}y_1 + a_{22}y_2 + a_{32}y_3 \le c_2 \\
& a_{13}y_1 + a_{23}y_2 + a_{33}y_3 = c_3 \\
& y_1 \ge 0,\ y_2 \le 0,\ y_3 \text{ free}
\end{aligned}$$

<figure class="tip-fig">
<svg viewBox="0 0 580 270" role="img" aria-label="Arrows linking each primal constraint to a dual variable sign, and each primal variable sign to a dual constraint">
<g font-size="14" fill="currentColor">
<text x="10" y="30">max Z = c₁x₁ + c₂x₂ + c₃x₃</text>
<text x="10" y="70">a₁₁x₁ + a₁₂x₂ + a₁₃x₃ ≤ b₁</text>
<text x="10" y="100">a₂₁x₁ + a₂₂x₂ + a₂₃x₃ ≥ b₂</text>
<text x="10" y="130">a₃₁x₁ + a₃₂x₂ + a₃₃x₃ = b₃</text>
<text x="10" y="172">x₁ ≥ 0, x₂ ≤ 0, x₃ free</text>
<text x="300" y="30">min W = b₁y₁ + b₂y₂ + b₃y₃</text>
<text x="300" y="70">a₁₁y₁ + a₂₁y₂ + a₃₁y₃ ≥ c₁</text>
<text x="300" y="100">a₁₂y₁ + a₂₂y₂ + a₃₂y₃ ≤ c₂</text>
<text x="300" y="130">a₁₃y₁ + a₂₃y₂ + a₃₃y₃ = c₃</text>
<text x="300" y="172">y₁ ≥ 0, y₂ ≤ 0, y₃ free</text>
</g>
<g class="acc" stroke="currentColor" stroke-width="1.4" fill="none">
<polyline points="222,65 268,65 268,196 320,196 320,180"/>
<polyline points="222,95 276,95 276,204 392,204 392,180"/>
<polyline points="222,125 284,125 284,212 455,212 455,180"/>
</g>
<g class="warm" stroke="currentColor" stroke-width="1.4" fill="none">
<polyline points="30,178 30,228 552,228 552,65 545,65"/>
<polyline points="100,178 100,238 560,238 560,95 545,95"/>
<polyline points="165,178 165,248 568,248 568,125 545,125"/>
</g>
<text x="300" y="266" font-size="13" class="warm" fill="currentColor">variable sign → constraint</text>
<text x="10" y="266" font-size="13" class="acc" fill="currentColor">constraint → variable sign</text>
</svg>
<figcaption>Blue: each primal constraint fixes the sign of one dual variable. Brown: each primal variable sign fixes the type of one dual constraint.</figcaption>
</figure>

Sign rules on the diagram:

- **Primal constraints to dual variables** (blue): "free" becomes "=", "=" becomes "free", and the other signs are reversed ($$\le$$ gives $$y_1 \ge 0$$, $$\ge$$ gives $$y_2 \le 0$$).
- **Primal variables to dual constraints** (brown): "free" becomes "=", "=" becomes "free", and the other signs stay the same ($$x_1 \ge 0$$ gives $$\ge c_1$$, $$x_2 \le 0$$ gives $$\le c_2$$).

Steps:

1. The dual has as many variables as the primal has constraints.
2. The constraint coefficient matrix is transposed.
3. The primal objective coefficients become the dual right-hand sides, and the primal right-hand sides become the dual objective coefficients.
4. Just plug into this template.
