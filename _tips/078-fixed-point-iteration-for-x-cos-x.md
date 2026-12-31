---
title: "Fixed-point iteration for x = cos x"
topic: "Numerical analysis"
order: 78
type: pdf
file: "assets/tips/078.pdf"
pages: 1
note: "Shows x=cos x has a unique root on (0,π/2) and that x_{n+1}=cos x_n converges because |cos x - x*|<|x - x*| (mean value theorem, |sin ξ|<1), with x*≈0.739 and a cobweb sketch."
---

### Goal

Find $$x$$ such that $$x = \cos x$$.

Method: start with $$x_0 \in [0, \frac{\pi}{2}]$$ and iterate $$x_{n+1} = \cos x_n$$.

### 1. A root exists and is unique

Intuition: the line $$y = x$$ crosses the falling curve $$y = \cos x$$ once.

Analytically: let $$f(x) = x - \cos x$$. Then $$f'(x) = 1 - \sin x \ge 0$$ on $$[0, \frac{\pi}{2}]$$, so $$f$$ is increasing. Also $$f(0) = -1$$ and $$f(\frac{\pi}{2}) = \frac{\pi}{2} - 0 > 0$$. Since $$f$$ is continuous, there is $$x^*$$ with $$f(x^*) = 0$$, $$x^* \in [0, \frac{\pi}{2}]$$. Since $$f$$ is increasing, $$x^*$$ is unique.

### 2. The method is robust

Want to show:

$$
\lvert \cos x - x^*\rvert < \lvert x - x^*\rvert .
$$

Proof: suppose some $$x \in (0, \frac{\pi}{2})$$ has $$\lvert \cos x - x^*\rvert > \lvert x - x^*\rvert$$. Since $$x^* = \cos x^*$$,

$$
\frac{\lvert \cos x - \cos x^*\rvert}{\lvert x - x^*\rvert} \ge 1 .
$$

By Lagrange's mean value theorem there is $$\xi \in (x, x^*)$$ (or $$(x^*, x)$$) with $$\lvert\cos'(\xi)\rvert \ge 1$$, that is $$\sin\xi \ge 1$$. This contradicts $$\xi \in (0, \frac{\pi}{2})$$. So $$\lvert \cos x - x^*\rvert < \lvert x - x^*\rvert$$.

*Note:* the contradiction assumption should be "$$\ge$$" rather than "$$>$$" to cover the equality case; the argument is the same.

### More precisely: a rate

Choose the interval $$(0, \frac{\pi}{2} - \varepsilon)$$ with $$\sin(\frac{\pi}{2} - \varepsilon) = 0.999$$. Then

$$
\begin{aligned}
\lvert x_{n+1} - x^*\rvert &= \lvert \cos x_n - \cos x^*\rvert \\
&= \lvert \sin\xi\rvert\,\lvert x_n - x^*\rvert < 0.999\,\lvert x_n - x^*\rvert ,
\end{aligned}
$$

$$
\lvert x_n - x^*\rvert < 0.999^n\,\lvert x_0 - x^*\rvert \;\Longrightarrow\; x_n \to x^* \text{ as } n \to +\infty .
$$

### In a graph

<figure class="tip-fig">
<svg viewBox="0 0 480 290" role="img" aria-label="Cobweb plot of x(n+1) = cos x(n) spiralling into the crossing of y = x and y = cos x"><line x1="50" y1="270" x2="435" y2="270" stroke="currentColor"/><line x1="50" y1="270" x2="50" y2="10" stroke="currentColor"/><text x="439" y="275" font-size="15" fill="currentColor">x</text><line x1="50" y1="270" x2="314.0" y2="6.0" stroke="currentColor" stroke-dasharray="5 4"/><text x="281" y="10" font-size="15" fill="currentColor">y = x</text><polyline points="50.0,50.0 54.4,50.0 58.8,50.2 63.2,50.4 67.6,50.7 72.0,51.1 76.4,51.6 80.8,52.2 85.2,52.8 89.6,53.6 94.0,54.4 98.4,55.3 102.8,56.3 107.2,57.4 111.6,58.6 116.0,59.8 120.4,61.2 124.8,62.6 129.2,64.1 133.6,65.7 138.0,67.4 142.4,69.1 146.8,71.0 151.2,72.9 155.6,74.9 160.0,76.9 164.4,79.1 168.8,81.3 173.2,83.6 177.6,86.0 182.0,88.4 186.4,90.9 190.8,93.5 195.2,96.2 199.6,98.9 204.0,101.7 208.4,104.6 212.8,107.5 217.2,110.5 221.6,113.6 226.0,116.7 230.4,119.9 234.8,123.2 239.2,126.5 243.6,129.8 248.0,133.2 252.4,136.7 256.8,140.2 261.2,143.8 265.6,147.5 270.0,151.1 274.4,154.9 278.8,158.6 283.2,162.4 287.6,166.3 292.0,170.2 296.4,174.1 300.8,178.1 305.2,182.1 309.6,186.2 314.0,190.3 318.4,194.4 322.8,198.5 327.2,202.7 331.6,206.9 336.0,211.2 340.4,215.4 344.8,219.7 349.2,224.0 353.6,228.3 358.0,232.6 362.4,237.0 366.8,241.3 371.2,245.7 375.6,250.1 380.0,254.4 384.4,258.8 388.8,263.2 393.2,267.6 397.6,272.0 402.0,276.4" fill="none" stroke="currentColor" class="acc" stroke-width="2"/><text x="344" y="197" font-size="15" fill="currentColor" class="acc">y = cos x</text><polyline points="336.0,270.0 336.0,211.2 108.8,211.2 108.8,57.8 262.2,57.8 262.2,144.6 175.4,144.6 175.4,84.8 235.2,84.8 235.2,123.5 196.5,123.5 196.5,97.0 223.0,97.0 223.0,114.6 205.4,114.6" fill="none" stroke="currentColor" class="warm" stroke-width="1.5"/><circle cx="212.6" cy="107.4" r="4" fill="currentColor"/><line x1="212.6" y1="107.4" x2="212.6" y2="270" stroke="currentColor" stroke-dasharray="2 3"/><text x="212.6" y="287" font-size="14" text-anchor="middle" fill="currentColor">x* ≈ 0.739</text><text x="336.0" y="287" font-size="14" text-anchor="middle" fill="currentColor">x₀</text><text x="395.6" y="287" font-size="14" text-anchor="middle" fill="currentColor">π/2</text><text x="44" y="55" font-size="14" text-anchor="end" fill="currentColor">1</text></svg>
<figcaption>Starting from x₀ = 1.3, the iterates x(n+1) = cos x(n) spiral into the crossing point x* ≈ 0.739.</figcaption>
</figure>

The notes give $$x^* \approx 0.73$$ (more digits: $$0.7391$$).
