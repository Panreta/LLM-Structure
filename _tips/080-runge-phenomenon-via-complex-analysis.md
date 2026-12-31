---
title: "Runge phenomenon via complex analysis"
topic: "Numerical analysis"
order: 80
type: pdf
file: "assets/tips/080.pdf"
pages: 1
note: "Explains why equispaced interpolation of 1/(1+25x^2) diverges near ±1: by Hermite's contour-integral error formula, convergence needs f analytic in a region bounded by a level curve of the node potential, but f has poles at ±0.2i inside it."
---

### Runge's phenomenon

Take

$$
f(x) = \frac{1}{1+25x^2}, \quad x \in [-1, 1].
$$

Interpolating it at equally spaced points gives wild oscillation near $$-1$$ and $$1$$.

Reason: $$f$$ should be analytic inside a region $$\Gamma$$ of the complex plane (an oval through $$\pm 1$$ that reaches $$\pm 0.5255i$$). But $$f$$ has poles at $$\pm 0.2i$$, inside that oval.

<figure class="tip-fig">
<svg viewBox="0 0 480 300" role="img" aria-label="Oval region in the complex plane through minus one and one, reaching 0.5255i, with poles at plus and minus 0.2i inside"><line x1="20" y1="150" x2="460" y2="150" stroke="currentColor"/><line x1="240" y1="10" x2="240" y2="290" stroke="currentColor"/><text x="452" y="142" font-size="14" fill="currentColor">Re</text><text x="246" y="22" font-size="14" fill="currentColor">Im</text><path d="M60.0,150.0 L63.6,141.4 L67.2,135.3 L70.8,130.1 L74.4,125.5 L78.0,121.2 L81.6,117.3 L85.2,113.7 L88.8,110.2 L92.4,107.0 L96.0,104.0 L99.6,101.1 L103.2,98.3 L106.8,95.7 L110.4,93.3 L114.0,90.9 L117.6,88.6 L121.2,86.5 L124.8,84.4 L128.4,82.5 L132.0,80.6 L135.6,78.8 L139.2,77.1 L142.8,75.5 L146.4,73.9 L150.0,72.5 L153.6,71.1 L157.2,69.7 L160.8,68.5 L164.4,67.3 L168.0,66.1 L171.6,65.0 L175.2,64.0 L178.8,63.1 L182.4,62.2 L186.0,61.3 L189.6,60.6 L193.2,59.8 L196.8,59.2 L200.4,58.6 L204.0,58.0 L207.6,57.5 L211.2,57.1 L214.8,56.7 L218.4,56.3 L222.0,56.1 L225.6,55.8 L229.2,55.6 L232.8,55.5 L236.4,55.4 L240.0,55.4 L243.6,55.4 L247.2,55.5 L250.8,55.6 L254.4,55.8 L258.0,56.1 L261.6,56.3 L265.2,56.7 L268.8,57.1 L272.4,57.5 L276.0,58.0 L279.6,58.6 L283.2,59.2 L286.8,59.8 L290.4,60.6 L294.0,61.3 L297.6,62.2 L301.2,63.1 L304.8,64.0 L308.4,65.0 L312.0,66.1 L315.6,67.3 L319.2,68.5 L322.8,69.7 L326.4,71.1 L330.0,72.5 L333.6,73.9 L337.2,75.5 L340.8,77.1 L344.4,78.8 L348.0,80.6 L351.6,82.5 L355.2,84.4 L358.8,86.5 L362.4,88.6 L366.0,90.9 L369.6,93.3 L373.2,95.7 L376.8,98.3 L380.4,101.1 L384.0,104.0 L387.6,107.0 L391.2,110.2 L394.8,113.7 L398.4,117.3 L402.0,121.2 L405.6,125.5 L409.2,130.1 L412.8,135.3 L416.4,141.4 L420.0,150.0 L420.0,150.0 L416.4,158.6 L412.8,164.7 L409.2,169.9 L405.6,174.5 L402.0,178.8 L398.4,182.7 L394.8,186.3 L391.2,189.8 L387.6,193.0 L384.0,196.0 L380.4,198.9 L376.8,201.7 L373.2,204.3 L369.6,206.7 L366.0,209.1 L362.4,211.4 L358.8,213.5 L355.2,215.6 L351.6,217.5 L348.0,219.4 L344.4,221.2 L340.8,222.9 L337.2,224.5 L333.6,226.1 L330.0,227.5 L326.4,228.9 L322.8,230.3 L319.2,231.5 L315.6,232.7 L312.0,233.9 L308.4,235.0 L304.8,236.0 L301.2,236.9 L297.6,237.8 L294.0,238.7 L290.4,239.4 L286.8,240.2 L283.2,240.8 L279.6,241.4 L276.0,242.0 L272.4,242.5 L268.8,242.9 L265.2,243.3 L261.6,243.7 L258.0,243.9 L254.4,244.2 L250.8,244.4 L247.2,244.5 L243.6,244.6 L240.0,244.6 L236.4,244.6 L232.8,244.5 L229.2,244.4 L225.6,244.2 L222.0,243.9 L218.4,243.7 L214.8,243.3 L211.2,242.9 L207.6,242.5 L204.0,242.0 L200.4,241.4 L196.8,240.8 L193.2,240.2 L189.6,239.4 L186.0,238.7 L182.4,237.8 L178.8,236.9 L175.2,236.0 L171.6,235.0 L168.0,233.9 L164.4,232.7 L160.8,231.5 L157.2,230.3 L153.6,228.9 L150.0,227.5 L146.4,226.1 L142.8,224.5 L139.2,222.9 L135.6,221.2 L132.0,219.4 L128.4,217.5 L124.8,215.6 L121.2,213.5 L117.6,211.4 L114.0,209.1 L110.4,206.7 L106.8,204.3 L103.2,201.7 L99.6,198.9 L96.0,196.0 L92.4,193.0 L88.8,189.8 L85.2,186.3 L81.6,182.7 L78.0,178.8 L74.4,174.5 L70.8,169.9 L67.2,164.7 L63.6,158.6 L60.0,150.0 Z" fill="currentColor" class="soft" stroke="currentColor" stroke-width="2"/><circle cx="60.0" cy="150" r="2.5" fill="currentColor"/><circle cx="96.0" cy="150" r="2.5" fill="currentColor"/><circle cx="132.0" cy="150" r="2.5" fill="currentColor"/><circle cx="168.0" cy="150" r="2.5" fill="currentColor"/><circle cx="204.0" cy="150" r="2.5" fill="currentColor"/><circle cx="240.0" cy="150" r="2.5" fill="currentColor"/><circle cx="276.0" cy="150" r="2.5" fill="currentColor"/><circle cx="312.0" cy="150" r="2.5" fill="currentColor"/><circle cx="348.0" cy="150" r="2.5" fill="currentColor"/><circle cx="384.0" cy="150" r="2.5" fill="currentColor"/><circle cx="420.0" cy="150" r="2.5" fill="currentColor"/><text x="60" y="170" font-size="14" text-anchor="middle" fill="currentColor">−1</text><text x="420" y="170" font-size="14" text-anchor="middle" fill="currentColor">1</text><text x="246" y="49" font-size="14" fill="currentColor">0.5255i</text><text x="240" y="119" font-size="18" text-anchor="middle" fill="currentColor" class="warm">×</text><text x="240" y="191" font-size="18" text-anchor="middle" fill="currentColor" class="warm">×</text><text x="252" y="119" font-size="14" fill="currentColor" class="warm">0.2i</text><text x="252" y="191" font-size="14" fill="currentColor" class="warm">−0.2i</text><text x="300" y="30" font-size="15" fill="currentColor">Γ: u(z) = ln 2 − 1</text></svg>
<figcaption>The limit curve u(z) = ln 2 − 1 for equally spaced nodes (dots) on [−1, 1]. The poles ±0.2i of f lie inside it, so equispaced interpolation diverges near the ends.</figcaption>
</figure>

### Why

The Hermite integral formula gives the error:

$$
f(x) - p_n(x) = \frac{1}{2\pi i}\int_\Gamma \frac{l(x)\,f(t)\,dt}{l(t)\,(t-x)} ,
$$

where $$t$$ runs over a contour $$\Gamma$$ in $$\mathbb{C}$$ and

$$
l(x) := (x-x_0)\cdots(x-x_n).
$$

We want $$\lvert f(x) - p_n(x)\rvert \to 0$$, so we need

$$
\left\lvert \frac{l(x)}{l(t)}\right\rvert \to 0 .
$$

So $$\Gamma$$ must be large enough to keep $$t$$ away from $$x_0, \dots, x_n$$. Look at the $$n$$-th root, $$\sqrt[n]{\lvert l(x)/l(t)\rvert}$$, and turn it into a function $$u_n$$.

### Counting

We want

$$
\sqrt[n+1]{\frac{\lvert x-x_0\rvert\cdots\lvert x-x_n\rvert}{\lvert t-x_0\rvert\cdots\lvert t-x_n\rvert}} < 1 .
$$

Take logs. Define

$$
u_n(z) = \frac{1}{n+1}\sum_{j=0}^{n} \ln\lvert z - x_j\rvert .
$$

We want $$u_n(t) > u_n(x)$$ as $$n \to \infty$$. For equally spaced nodes,

$$
\begin{aligned}
\lim_{n\to\infty} u_n(z) = -1 + \tfrac12\,\mathrm{Re}\big[&(z+1)\ln(z+1) \\
&- (z-1)\ln(z-1)\big] .
\end{aligned}
$$

From $$u_n(t) > u_n(x)$$: $$t$$ must lie outside the oval $$\Gamma$$.

Side observations:

- Observation 1: as $$n$$ increases, $$u_n(x)$$ becomes larger.
- Observation 2: as $$\lvert x\rvert$$ increases, $$u$$ increases.

### Conclusion

Since $$f$$ needs to be analytic inside $$\Gamma$$: the smoother $$f$$ is, the lower the error.
