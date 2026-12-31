---
title: "Correlated events via Gaussian thresholds"
topic: "Probability"
order: 115
type: pdf
file: "assets/tips/115.pdf"
pages: 1
note: "Scratch work on simulating two events with given probabilities and correlation: corr(1_A,1_B) = (P(A∩B)-p_A p_B)/sqrt(p_A p_B (1-p_A)(1-p_B)), thresholds a = Phi^{-1}(p) on correlated normals with Omega = M M^T."
---

*Messy scratch notes. This is the main thread; unrelated fragments are listed at the end.*

### Goal

Two events $$A, B$$ with $$P(A) = P_A$$, $$P(B) = P_B$$ and a given correlation $$\operatorname{corr}(A, B) = \rho$$. Find $$P(A \cap B)$$, then simulate the pair with a normal random variable.

### Intersection from the correlation

Use indicators $$1_A, 1_B$$:

$$\rho = \frac{\operatorname{cov}(1_A, 1_B)}{\sqrt{\operatorname{var}(1_A)\operatorname{var}(1_B)}}.$$

Since $$E[1_A^2] = E[1_A] = P_A$$:

$$\begin{aligned}
\operatorname{var}(1_A) &= E(1_A - P_A)^2 \\
&= E(1_A) - 2P_AE(1_A) + P_A^2 \\
&= P_A - P_A^2 = P_A(1 - P_A).
\end{aligned}$$

$$\begin{aligned}
\operatorname{cov}(1_A, 1_B) &= E\big[(1_A - P_A)(1_B - P_B)\big] \\
&= E(1_A1_B) - P_AP_B \\
&= P(A \cap B) - P_AP_B.
\end{aligned}$$

So

$$\rho = \frac{P(A \cap B) - P_AP_B}{\sqrt{P_AP_B(1 - P_A)(1 - P_B)}},$$

$$P(A \cap B) = \rho\sqrt{P_AP_B(1 - P_A)(1 - P_B)} + P_AP_B.$$

### The four cells

$$\begin{aligned}
p^1 &= P(A \cap B), \\
p^2 &= P(A \cap B^c) = P_A - P(A \cap B), \\
p^3 &= P(A^c \cap B) = P_B - P(A \cap B), \\
p^4 &= P(A^c \cap B^c) = 1 - [\text{unreadable}].
\end{aligned}$$

(The last one is $$1 - p^1 - p^2 - p^3$$.)

### Simulation with one normal variable

Draw $$z \sim N(0, 1)$$ and cut the real line at

$$\begin{aligned}
a &= \Phi^{-1}(p^1), \\
b &= \Phi^{-1}(p^1 + p^2), \\
c &= \Phi^{-1}(p^1 + p^2 + p^3).
\end{aligned}$$

- $$z \in (-\infty, a]$$: $$A$$ yes, $$B$$ yes.
- $$z \in [a, b)$$: $$A$$ yes, $$B$$ no.
- $$z \in$$ [rest not written].

(Side remark: $$\Phi^{-1}(\tfrac12) = 0$$, the centre of the bell.)

<figure class="tip-fig">
<svg viewBox="0 0 480 240" role="img" aria-label="Standard normal density cut at a, b, c into four areas p1 to p4">
<path d="M12.5 199.7 L19.0 199.5 L25.5 199.3 L32.0 199.0 L38.5 198.7 L45.0 198.2 L51.5 197.6 L58.0 196.8 L64.5 195.8 L71.0 194.6 L77.5 193.0 L84.0 191.0 L90.5 188.7 L97.0 185.8 L103.5 182.4 L110.0 178.4 L116.5 173.8 L123.0 168.4 L129.5 162.4 L136.0 155.6 L142.5 148.2 L149.0 140.1 L155.5 131.5 L162.0 122.3 L168.5 112.9 L175.0 103.2 L181.5 93.6 L188.0 84.1 L194.5 75.1 L201.0 66.7 L207.5 59.2 L214.0 52.7 L220.5 47.4 L227.0 43.6 L233.5 41.2 L240.0 40.4 L246.5 41.2 L253.0 43.6 L259.5 47.4 L266.0 52.7 L272.5 59.2 L279.0 66.7 L285.5 75.1 L292.0 84.1 L298.5 93.6 L305.0 103.2 L311.5 112.9 L318.0 122.3 L324.5 131.5 L331.0 140.1 L337.5 148.2 L344.0 155.6 L350.5 162.4 L357.0 168.4 L363.5 173.8 L370.0 178.4 L376.5 182.4 L383.0 185.8 L389.5 188.7 L396.0 191.0 L402.5 193.0 L409.0 194.6 L415.5 195.8 L422.0 196.8 L428.5 197.6 L435.0 198.2 L441.5 198.7 L448.0 199.0 L454.5 199.3 L461.0 199.5 L467.5 199.7" fill="none" class="acc" stroke="currentColor" stroke-width="2.5"/>
<line x1="10" y1="200" x2="470" y2="200" stroke="currentColor" stroke-width="1.5"/>
<line x1="172.6" y1="200" x2="172.6" y2="106.7" stroke="currentColor" stroke-width="1.5"/>
<line x1="231.8" y1="200" x2="231.8" y2="41.7" stroke="currentColor" stroke-width="1.5"/>
<line x1="274.1" y1="200" x2="274.1" y2="60.9" stroke="currentColor" stroke-width="1.5"/>
<text x="168" y="220" font-size="15" fill="currentColor">a</text>
<text x="227" y="220" font-size="15" fill="currentColor">b</text>
<text x="270" y="220" font-size="15" fill="currentColor">c</text>
<text x="132" y="190" font-size="15" fill="currentColor">p¹</text>
<text x="192" y="160" font-size="15" fill="currentColor">p²</text>
<text x="244" y="160" font-size="15" fill="currentColor">p³</text>
<text x="300" y="170" font-size="15" fill="currentColor">p⁴</text>
<text x="330" y="60" font-size="14" class="acc" fill="currentColor">φ(z), z ~ N(0, 1)</text>
<text x="40" y="236" font-size="13" fill="currentColor">example: p¹ = 0.15, p² = 0.30, p³ = 0.25, p⁴ = 0.30</text>
</svg>
<figcaption>Cutting N(0, 1) at a = Φ⁻¹(p¹), b = Φ⁻¹(p¹+p²), c = Φ⁻¹(p¹+p²+p³) gives four regions with probabilities p¹ to p⁴ (cut points computed for the example values).</figcaption>
</figure>

### Several events: correlated normals

For events $$A_1, A_2, \dots$$ the notes switch to a vector of normals.

- Correlation matrix: $$\Omega = \begin{pmatrix} 1 & \rho \\ \rho & 1 \end{pmatrix}$$, with entries $$a_{ij} = \operatorname{corr}(A_i, A_j)$$.
- Factor $$\Omega = MM^T$$.
- Draw independent $$v = (z_1, z_2)^T$$ and set $$v' = Mv$$; then $$v'$$ has correlation matrix $$\Omega$$.
- Each $$p_i$$ gives a threshold $$a_i$$ (so $$a_i = \Phi^{-1}(p_i)$$). Event $$i$$ happens if $$v_i' < a_i$$, and not if $$v_i' \ge a_i$$.

*Note:* the correlation of the normals $$v'$$ is not in general equal to the correlation of the resulting events, so using $$\operatorname{corr}(A_i, A_j)$$ directly as the entries of $$\Omega$$ is only an approximation.

### Unrelated fragments on the same page

- $$Cr^4$$, $$4Cr^3$$, $$12Cr^2$$, ...; $$24C + 8C - 8C = A$$, so $$C = A/24$$.
- Separation of variables: $$YX'' = -XY''$$, so $$X''/X = -Y''/Y = \lambda$$, with cases $$-\lambda > 0$$, $$\lambda < 0$$.
- $$u_t = 0$$, $$\Delta u_t = 0$$, $$\frac{d\,\Delta u}{dt} = 0$$, so $$\Delta u = C$$?
- Markov's inequality: $$aP(X \ge a) \le E(X)$$, with a small step sketch of $$P(X \ge a)$$.
- $$\varphi^2 = 1$$.
