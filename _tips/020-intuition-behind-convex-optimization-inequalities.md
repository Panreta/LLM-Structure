---
title: "Intuition behind convex optimization inequalities"
topic: "Optimization"
order: 20
type: pdf
file: "assets/tips/020.pdf"
pages: 4
note: "A list of 13 convex-analysis facts with intuitions: subgradients, subdifferential calculus, the conjugate f* read as energy with Fenchel's inequality f(x)+f*(y) ≥ ⟨y,x⟩, f** ≤ f, the conjugate subgradient theorem, prox nonexpansiveness, L-smooth upper bounds, co-coercivity, strong convexity, the prox-gradient map T_L and the fundamental prox-grad inequality."
---

Intuition for the inequalities in convex optimization.

### 1. Subgradient

$$g$$ is a subgradient of $$f$$ at $$x$$ if

$$f(y) \ge f(x) + \langle g, y - x\rangle.$$

For $$y, x \in \mathbb{R}$$ with $$y > x$$:

$$\frac{f(y) - f(x)}{y - x} \ge g,$$

so the chord from $$x$$ to $$y$$ is steeper than the line of slope $$\tan\theta = g$$.

<figure class="tip-fig">
<svg viewBox="0 0 480 270" role="img" aria-label="Convex curve with a chord from x to y lying above the tangent line of slope g at x">
<polyline points="28.0,228.2 37.6,229.1 47.2,229.7 56.8,230.0 66.4,229.9 76.0,229.6 85.6,228.8 95.2,227.8 104.8,226.5 114.4,224.8 124.0,222.8 133.6,220.5 143.2,217.8 152.8,214.9 162.4,211.6 172.0,207.9 181.6,204.0 191.2,199.7 200.8,195.2 210.4,190.2 220.0,185.0 229.6,179.4 239.2,173.6 248.8,167.3 258.4,160.8 268.0,153.9 277.6,146.8 287.2,139.3 296.8,131.4 306.4,123.3 316.0,114.8 325.6,106.0 335.2,96.9 344.8,87.4 354.4,77.6 364.0,67.5 373.6,57.1 383.2,46.4 392.8,35.3 402.4,23.9 412.0,12.2" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="140" y1="218.75" x2="380" y2="50" class="warm" stroke="currentColor" stroke-width="1.6"/>
<line x1="44" y1="245.75" x2="428" y2="137.75" class="acc" stroke="currentColor" stroke-width="1.6"/>
<line x1="380" y1="50" x2="380" y2="250" stroke="currentColor" stroke-dasharray="4 4"/>
<line x1="140" y1="218.75" x2="140" y2="250" stroke="currentColor" stroke-dasharray="4 4"/>
<circle cx="140" cy="218.75" r="4" fill="currentColor"/>
<circle cx="380" cy="50" r="4" fill="currentColor"/>
<text x="134" y="266" font-size="15" fill="currentColor">x</text>
<text x="375" y="266" font-size="15" fill="currentColor">y</text>
<text x="300" y="100" font-size="14" class="warm" fill="currentColor">chord</text>
<text x="330" y="180" font-size="14" class="acc" fill="currentColor">slope g = tan θ</text>
<text x="420" y="30" font-size="15" fill="currentColor">f</text>
</svg>
<figcaption>For convex f the chord slope (f(y) − f(x))/(y − x) is at least g.</figcaption>
</figure>

No doubt: for convex $$f$$, every $$x \in \operatorname{dom} f$$ has a subgradient.

### 2. Subdifferential calculus

$$\partial f_1(x) + \partial f_2(x) \subseteq \partial(f_1 + f_2)(x)$$

$$A^T\big(\partial f[A(x) + b]\big) \subseteq \partial h(x), \quad h(x) := f[A(x) + b]$$

$$\operatorname{conv}\Big(\bigcup_{i\in I(x)} \partial f_i(x)\Big) \subseteq \partial f(x), \quad f(x) = \max_{i\in I} f_i(x)$$

Abstractly: taking subgradients first and then doing the operation gives a smaller set.

### 3. Conjugate function

$$f^*(y) = \max_x\{\langle y, x\rangle - f(x)\}$$

is the conjugate function of $$f(x)$$. Take $$x$$ as a displacement and $$y$$ as a force. Then $$y^T x$$ is the work of the external force on the system, $$f(x)$$ can be seen as potential energy, and $$f^*(y)$$ is the other kinds of energy produced by $$y$$.

### 4. Fenchel's inequality

$$f(x) + f^*(y) \ge \langle y, x\rangle.$$

The energy of the system has a bound (written "U.B." in the note), which is the work done by $$y$$ on the system.

*Note:* $$\langle y, x\rangle$$ is a lower bound for the energy $$f(x) + f^*(y)$$, not an upper bound.

### 5. Biconjugate

$$f^{**} \le f$$, and $$f^{**}$$ must be convex. If $$f$$ is not convex, look at the concave region: after the transformation it must also become convex.

<figure class="tip-fig">
<svg viewBox="0 0 480 250" role="img" aria-label="Double-well curve f equal to x to the fourth minus 2 x squared, with its biconjugate drawn as the flat segment joining the two minima">
<polyline points="32.0,54.6 38.5,87.3 45.0,115.6 51.5,139.9 58.0,160.5 64.5,177.6 71.0,191.7 77.5,202.9 84.0,211.4 90.5,217.7 97.0,221.9 103.5,224.3 110.0,225.0 116.5,224.3 123.0,222.5 129.5,219.6 136.0,215.9 142.5,211.6 149.0,206.8 155.5,201.7 162.0,196.3 168.5,190.9 175.0,185.6 181.5,180.5 188.0,175.6 194.5,171.1 201.0,167.0 207.5,163.5 214.0,160.5 220.5,158.1 227.0,156.4 233.5,155.3 240.0,155.0 246.5,155.3 253.0,156.4 259.5,158.1 266.0,160.5 272.5,163.5 279.0,167.0 285.5,171.1 292.0,175.6 298.5,180.5 305.0,185.6 311.5,190.9 318.0,196.3 324.5,201.7 331.0,206.8 337.5,211.6 344.0,215.9 350.5,219.6 357.0,222.5 363.5,224.3 370.0,225.0 376.5,224.3 383.0,221.9 389.5,217.7 396.0,211.4 402.5,202.9 409.0,191.7 415.5,177.6 422.0,160.5 428.5,139.9 435.0,115.6 441.5,87.3 448.0,54.6" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="110" y1="225" x2="370" y2="225" class="acc" stroke="currentColor" stroke-width="2.5" stroke-dasharray="7 5"/>
<text x="250" y="140" font-size="14" fill="currentColor">f = x⁴ − 2x² (concave part)</text>
<text x="200" y="245" font-size="14" class="acc" fill="currentColor">f** (flat)</text>
</svg>
<figcaption>f** fills the concave dip of f with its convex envelope, so f** ≤ f.</figcaption>
</figure>

### 6. Conjugate subgradient theorem

Let $$f$$ be proper and convex. Then

$$\begin{aligned}
&\text{(i) } \langle x, y\rangle = f(x) + f^*(y) \\
\iff &\text{(ii) } y \in \partial f(x) \\
\iff &\text{(iii) (for } f \text{ closed) } x \in \partial f^*(y).
\end{aligned}$$

Consider

$$F(x,y) = f(x) + f^*(y) - \langle x, y\rangle \ge 0$$

by Fenchel's inequality. So $$F(x,y) = 0$$ is the global minimum of a convex function, hence

$$\begin{aligned}
\partial_x F(x,y) &= \partial f(x) - y \ni 0, \\
\partial_y F(x,y) &= \partial f^*(y) - x \ni 0,
\end{aligned}$$

which gives $$y \in \partial f(x)$$ and $$x \in \partial f^*(y)$$.

Closedness of $$f$$ is needed for $$f^{**} = f$$; otherwise the theorem may fail for $$f^*$$. See the proof for details.

### 7. Nonexpansiveness of prox

$$\lVert \operatorname{prox}_f(x) - \operatorname{prox}_f(y)\rVert \le \lVert x - y\rVert,$$

that is, $$\lvert CD\rvert \le \lvert AB\rvert$$ in the picture.

<figure class="tip-fig">
<svg viewBox="0 0 480 220" role="img" aria-label="Disc as feasible set, points A and B outside, their nearest points C and D on the disc boundary">
<circle cx="120" cy="110" r="60" class="soft" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.6"/>
<line x1="330" y1="50" x2="330" y2="170" class="warm" stroke="currentColor" stroke-width="2"/>
<line x1="177.7" y1="93.5" x2="177.7" y2="126.5" class="acc" stroke="currentColor" stroke-width="2.5"/>
<line x1="330" y1="50" x2="177.7" y2="93.5" stroke="currentColor" stroke-dasharray="4 4"/>
<line x1="330" y1="170" x2="177.7" y2="126.5" stroke="currentColor" stroke-dasharray="4 4"/>
<circle cx="330" cy="50" r="4" fill="currentColor"/><circle cx="330" cy="170" r="4" fill="currentColor"/>
<circle cx="177.7" cy="93.5" r="4" fill="currentColor"/><circle cx="177.7" cy="126.5" r="4" fill="currentColor"/>
<text x="340" y="48" font-size="15" fill="currentColor">A = x</text>
<text x="340" y="182" font-size="15" fill="currentColor">B = y</text>
<text x="184" y="84" font-size="15" fill="currentColor">C</text>
<text x="184" y="146" font-size="15" fill="currentColor">D</text>
<text x="90" y="115" font-size="14" fill="currentColor">feasible</text>
</svg>
<figcaption>C and D are the nearest feasible points to x and y, and they are closer together.</figcaption>
</figure>

Checking that $$C, D$$ lie in the feasible set is the "prox": prox is an operation that moves the points $$x, y$$ to the "nearest" points of the feasible set.

### 8. L-smooth upper bound

$$f$$ is $$L$$-smooth over a convex set:

$$f(y) \le f(x) + \langle \nabla f(x), y - x\rangle + \frac{L}{2}\lVert x - y\rVert^2.$$

Reason: by Taylor,

$$\begin{aligned}
f(y) = f(x) &+ \langle \nabla f(x), y - x\rangle \\
&+ \tfrac{1}{2}(y-x)^T \nabla^2 f(\xi)(y-x),
\end{aligned}$$

with $$\xi = x + \theta(y - x)$$, $$\theta \in (0,1)$$, and

$$\nabla^2 f(\xi) = \frac{\lVert \nabla f(y) - \nabla f(x)\rVert}{\lVert y - x\rVert} \le L \;\Longrightarrow\; f(y) \le \cdots$$

*Note:* the "=" here is only a heuristic; what is meant is that the Hessian norm is bounded by $$L$$.

This is an upper bound for estimating $$f(y)$$, while

$$f(y) \ge f(x) + \langle \nabla f(x), y - x\rangle + \frac{1}{2L}\lVert \nabla f(x) - \nabla f(y)\rVert^2$$

is a lower bound. This inequality is less intuitive.

### 9. Co-coercivity

$$\langle \nabla f(x) - \nabla f(y), x - y\rangle \ge \frac{1}{L}\lVert \nabla f(x) - \nabla f(y)\rVert^2$$

uses gradients to measure distance. For a goat that is good at measuring angles but not distances, it may help (joking).

### 10. Strong convexity

$$f(x) - \frac{\sigma}{2}\lVert x\rVert^2$$ is convex, so $$f$$ is "more convex" than $$\frac{\sigma}{2}\lVert x\rVert^2$$. A function whose graph has a flat bottom is not strongly convex.

<figure class="tip-fig">
<svg viewBox="0 0 480 150" role="img" aria-label="Flat-bottomed convex function, which is not strongly convex">
<polyline points="150,20 200,120 290,120 340,20" fill="none" stroke="currentColor" stroke-width="2"/>
<text x="215" y="142" font-size="14" fill="currentColor">flat bottom</text>
</svg>
<figcaption>Convex, but not strongly convex.</figcaption>
</figure>

### 11. Unique minimizer

For a strongly convex function $$f$$:

$$f(x) - f(x^*) \ge \frac{\sigma}{2}\lVert x - x^*\rVert^2,$$

so $$x^*$$ is the unique minimizer of $$f$$.

<figure class="tip-fig">
<svg viewBox="0 0 480 230" role="img" aria-label="Starting at x star, the curve f lies above the parabola sigma over 2 times x minus x star squared">
<line x1="100" y1="200" x2="440" y2="200" stroke="currentColor"/>
<polyline points="120.0,200.0 130.0,199.8 140.0,199.3 150.0,198.4 160.0,197.2 170.0,195.6 180.0,193.7 190.0,191.4 200.0,188.8 210.0,185.8 220.0,182.5 230.0,178.8 240.0,174.8 250.0,170.4 260.0,165.7 270.0,160.6 280.0,155.2 290.0,149.4 300.0,143.3 310.0,136.8 320.0,130.0 330.0,122.8 340.0,115.3 350.0,107.4 360.0,99.2 370.0,90.6 380.0,81.7 390.0,72.4 400.0,62.8" fill="none" stroke="currentColor" stroke-width="2"/>
<polyline points="120.0,200.0 130.0,199.9 140.0,199.7 150.0,199.2 160.0,198.6 170.0,197.8 180.0,196.8 190.0,195.7 200.0,194.4 210.0,192.9 220.0,191.2 230.0,189.4 240.0,187.4 250.0,185.2 260.0,182.8 270.0,180.3 280.0,177.6 290.0,174.7 300.0,171.7 310.0,168.4 320.0,165.0 330.0,161.4 340.0,157.7 350.0,153.7 360.0,149.6 370.0,145.3 380.0,140.8 390.0,136.2 400.0,131.4" fill="none" class="acc" stroke="currentColor" stroke-width="2"/>
<circle cx="120" cy="200" r="4" fill="currentColor"/>
<text x="112" y="222" font-size="15" fill="currentColor">x*</text>
<text x="380" y="55" font-size="15" fill="currentColor">f(x) − f(x*)</text>
<text x="405" y="135" font-size="15" class="acc" fill="currentColor">(σ/2)‖x − x*‖²</text>
</svg>
<figcaption>Away from x*, f grows at least like the parabola, so no other point can be a minimum.</figcaption>
</figure>

(The sketch is basically like this, but the graph is drawn for $$f(x) - f(x^*) \ge \frac{\sigma}{2}\lVert x\rVert^2 - \frac{\sigma}{2}\lVert x^*\rVert^2$$.)

### 12. Prox-gradient map

$$T_L(x) = \operatorname{prox}_{\frac{g}{L}}\Big[x - \frac{1}{L}\nabla f(x)\Big].$$

The outer prox is a projection; the inner step is gradient descent. If gradient descent moves a point out of the feasible set, the method is meaningless, so the prox brings it back.

### 13. Fundamental prox-grad inequality

With $$F = f + g$$:

$$\begin{aligned}
F(x) - F(T_L(y)) \ge\ &\frac{L}{2}\lVert x - T_L(y)\rVert^2 \\
&- \frac{L}{2}\lVert x - y\rVert^2 + \ell_f(x,y),
\end{aligned}$$

$$\ell_f(x,y) = f(x) - f(y) - \langle \nabla f(y), x - y\rangle.$$

We want to get $$x$$ from $$y$$; $$\ell_f(x,y)$$ is the gradient-descent part.

In the end, the nicest thing is this: at points $$x \in \operatorname{dom} f$$ where $$f$$ is not differentiable, we can use $$\partial f(x)$$ to estimate the optimal point or stationary point. In other words, we can take a "derivative" at non-differentiable points.
