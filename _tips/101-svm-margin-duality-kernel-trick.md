---
title: "SVM: margin, duality, kernel trick"
topic: "Machine learning"
order: 101
type: pdf
file: "assets/tips/101.pdf"
pages: 3
note: "Derives the hard-margin SVM (margin 2/||w||), its Lagrangian and dual problem with weak/strong duality and a worked example min x^2 s.t. x>=1, then the kernel trick with polynomial and RBF kernels."
---

### 1. Lead-in

We want a hyperplane that separates the data points into two classes.

<figure class="tip-fig">
<svg viewBox="0 0 480 310" role="img" aria-label="Separating hyperplane with the positive and negative hyperplanes and the margin">
<line x1="30" y1="290" x2="460" y2="290" stroke="currentColor" stroke-width="1.5"/>
<line x1="40" y1="300" x2="40" y2="10" stroke="currentColor" stroke-width="1.5"/>
<line x1="120" y1="40" x2="340" y2="260" stroke="currentColor" stroke-width="2"/>
<line x1="148.3" y1="11.7" x2="368.3" y2="231.7" class="acc" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 4"/>
<line x1="91.7" y1="68.3" x2="311.7" y2="288.3" class="warm" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 4"/>
<circle cx="300" cy="163.4" r="5" class="acc" fill="currentColor"/>
<circle cx="340" cy="80" r="5" class="acc" fill="currentColor"/>
<circle cx="410" cy="150" r="5" class="acc" fill="currentColor"/>
<circle cx="380" cy="60" r="5" class="acc" fill="currentColor"/>
<circle cx="180" cy="156.6" r="5" class="warm" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="100" cy="150" r="5" class="warm" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="150" cy="230" r="5" class="warm" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="90" cy="245" r="5" class="warm" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="180" y1="156.6" x2="293" y2="163" stroke="currentColor" stroke-width="1.5"/>
<polygon points="300,163.4 290,158.5 290.5,167.5" fill="currentColor"/>
<line x1="201.7" y1="178.3" x2="258.3" y2="121.7" stroke="currentColor" stroke-width="1"/>
<line x1="230" y1="150" x2="262" y2="118" class="acc" stroke="currentColor" stroke-width="2"/>
<text x="232" y="132" font-size="14" fill="currentColor">L</text>
<text x="264" y="112" font-size="15" class="acc" fill="currentColor">w</text>
<text x="300" y="186" font-size="14" fill="currentColor">x₁</text>
<text x="160" y="146" font-size="14" fill="currentColor">x₀</text>
<text x="300" y="22" font-size="14" class="acc" fill="currentColor">wᵀx + b = 1</text>
<text x="350" y="262" font-size="14" fill="currentColor">wᵀx + b = 0</text>
<text x="56" y="56" font-size="14" class="warm" fill="currentColor">wᵀx + b = −1</text>
</svg>
<figcaption>Positive hyperplane wᵀx + b = 1, separating hyperplane wᵀx + b = 0, negative hyperplane wᵀx + b = −1; the margin L between them is 2/‖w‖.</figcaption>
</figure>

In math terms: take two points $$(x_1, y_1)$$ on the positive hyperplane and $$(x_0, y_0)$$ on the negative one, and maximize the margin $$L$$. Subtracting the two plane equations:

$$\vec w^{\,T}(\vec x_1 - \vec x_0) = 2 \qquad (1)$$

where $$\vec x_1 = (x_1, y_1) - (0, 0)$$ and $$\vec x_0 = (x_0, y_0) - (0, 0)$$.

For two points $$\vec x_p, \vec x_q$$ on the same plane, $$\vec w^{\,T}(\vec x_p - \vec x_q) = 0$$ (2). So $$\vec w$$ is normal to the planes.

From (1), with $$\theta$$ the angle between $$\vec x_1 - \vec x_0$$ and $$\vec w$$:

$$\lVert \vec x_1 - \vec x_0\rVert\cos\theta = L,$$

$$\lVert \vec x_1 - \vec x_0\rVert\,\lVert \vec w\rVert\cos\theta = 2 \;\Rightarrow\; L = \frac{2}{\lVert \vec w\rVert}.$$

So maximizing $$L$$ is the same as minimizing $$\lVert \vec w\rVert$$.

Labels: let $$y_i = \pm 1$$ say on which side point $$i$$ lies: $$y_i = 1$$ when $$\vec w\cdot\vec x_i + b \ge 1$$, and $$y_i = -1$$ when $$\vec w\cdot\vec x_i + b \le -1$$.

**Optimization problem:**

$$\min \lVert \vec w\rVert \quad \text{s.t.} \quad y_i(\vec w\cdot\vec x_i + b) \ge 1,$$

where $$i$$ runs over all $$s$$ data points.

Turn the inequality into an equality with slack variables $$p_i$$:

$$\min f(\vec w) = \frac{\lVert \vec w\rVert^2}{2} \quad (f : \mathbb{R}^n \to \mathbb{R})$$

$$\text{s.t.}\quad g_i(\vec w, b) = y_i(\vec w\cdot\vec x_i + b) - 1 = p_i^2.$$

(A side condition on $$p_i$$ follows; it reads like $$p_i \ge 0$$ but is [unreadable].)

### 2. The Lagrangian

$$\begin{aligned}
L(\vec w, b, \lambda_i, p_i) = {} & \frac{\lVert \vec w\rVert^2}{2} \\
& - \sum_{i=1}^s \lambda_i\big[y_i(\vec w\cdot\vec x_i + b) - 1 - p_i^2\big].
\end{aligned}$$

Set $$\nabla L = 0$$ (derivatives in $$\vec w, b, \lambda_i, p_i$$):

$$\begin{aligned}
\vec w - \textstyle\sum_{i=1}^s \lambda_i y_i \vec x_i &= 0 & (3) \\
-\textstyle\sum_{i=1}^s \lambda_i y_i &= 0 & (4) \\
y_i(\vec w\cdot\vec x_i + b) - 1 - p_i^2 &= 0 & (5) \\
2\lambda_i p_i = 0 \;\Rightarrow\; \lambda_i p_i^2 &= 0 & (6)
\end{aligned}$$

Putting (5) into (6):

$$\lambda_i\big[y_i(\vec w\cdot\vec x_i + b) - 1\big] = 0.$$

Since $$y_i(\vec w\cdot\vec x_i + b) \ge 1$$:

1. $$\lambda_i = 0$$, $$y_i(\vec w\cdot\vec x_i + b) - 1 = 0$$ [the relation sign here is hard to read].

*Note:* the case list stops after case 1. The usual split is: either $$\lambda_i = 0$$ (point strictly outside the margin), or $$\lambda_i \ne 0$$ and $$y_i(\vec w\cdot\vec x_i + b) = 1$$ (a support vector).

**Lemma:** $$\lambda_i \ge 0$$.

If $$\lambda_i < 0$$, then the term $$-\sum_i \lambda_i\big[y_i(\vec w\cdot\vec x_i + b) - 1 - p_i^2\big] < 0$$. Then the larger $$y_i(\vec w\cdot\vec x_i + b)$$, the smaller $$\lVert \vec w\rVert$$, which violates the constraint. $$\square$$

Simpler: at the optimum $$\nabla f \in \operatorname{span}\{\nabla g_i\}$$, and since $$\nabla f$$ points into the feasible side between $$\nabla g_i$$ and $$\nabla g_j$$ (small sketch of three arrows), $$\lambda_i \ge 0$$.

*Note:* both arguments are informal; the standard reason is the KKT dual feasibility condition for inequality constraints.

### 3. The dual problem

Let $$\vec w^*, b^*$$ be optimal. Define

$$q(\lambda_i) \triangleq \min_{\vec w, b} L(\vec w, b, \lambda_i) \le f(\vec w^*) - \sum_{i=1}^s \lambda_i\,g_i(\vec w^*, b^*).$$

Since $$\lambda_i \ge 0$$ and $$g_i(\vec w^*, b^*) \ge 0$$, each $$\lambda_i\,g_i(\vec w^*, b^*) \ge 0$$. So

$$q(\lambda_i) \le f(\vec w^*) - \sum_{i=1}^s \lambda_i\,g_i(\vec w^*, b^*) \le f(\vec w^*) \le f(\vec w).$$

We want $$\lambda_i^*$$ with $$q(\lambda_i) \le q(\lambda_i^*) \le f(\vec w^*) \le f(\vec w)$$, pushing $$q(\lambda_i^*)$$ up toward $$f(\vec w^*)$$.

Margin notes: $$q(\lambda_i^*) < f(\vec w^*)$$: weak duality. $$q(\lambda_i^*) = f(\vec w^*)$$: strong duality.

*Note:* weak duality is usually stated as $$q(\lambda^*) \le f(\vec w^*)$$; a strict gap is the case where strong duality fails.

**Dual problem:**

$$\max q(\lambda_i) = \max\Big[\min_{\vec w, b} L(\vec w, b, \lambda_i)\Big] \quad \text{s.t.} \quad \lambda_i \ge 0,\ i \in [\![1, s]\!].$$

**Lemma:** if $$q(\lambda_i^*) = f(\vec w^*)$$, the problem and its dual reach their optima at the same time.

Proof:

- $$f(\vec w) \ge q(\lambda_i^*) = f(\vec w^*)$$, so $$f(\vec w^*) \le f(\vec w)$$.
- $$f(\vec w) \ge q(\lambda_i^*) = f(\vec w^*) \ge q(\lambda_i)$$, so $$q(\lambda_i^*) \ge q(\lambda_i)$$. $$\square$$

**Example 1.** Original problem: $$\min f(x) = x^2$$ s.t. $$x - 1 \ge 0$$.

$$q(\lambda) = \min_x L(x, \lambda) = \min_x\big[x^2 - \lambda(x - 1)\big], \quad \lambda \ge 0.$$

$$\partial L/\partial x = 0 \Rightarrow x = \lambda/2 \Rightarrow q(\lambda) = -\frac{\lambda^2}{4} + \lambda.$$

$$\max q(\lambda) = 1$$ at $$\lambda = 2$$, $$x = 1$$, which equals $$\min f = 1$$.

We use the dual problem to simplify the original problem. Substituting (3) and (4) into $$L$$:

$$\begin{aligned}
\max q(\lambda) = \max\Big(&\sum_{i=1}^s \lambda_i \\
&- \frac12\sum_{i=1}^s\sum_{j=1}^s \lambda_i\lambda_j y_i y_j\,(\vec x_i\cdot\vec x_j)\Big)
\end{aligned}$$

s.t. $$\lambda_i \ge 0$$, $$i \in [\![1, s]\!]$$.

Solve for $$\lambda_i$$; then (3) gives $$\vec w$$; then $$y_i(\vec w\cdot\vec x_i + b) - 1 = 0$$ on a support vector gives $$b$$.

### 4. Kernel trick

Some problems cannot be separated in the plane but can be after mapping to a higher dimension. (Sketch: a cluster of points of one class surrounded by the other class in the plane, lifted into 3D where a flat plane separates them.)

Map $$\vec x_i \to T(\vec x_i)$$. The dual becomes

$$\begin{aligned}
\max q(\lambda) = \max\Big(&\sum_{i=1}^s \lambda_i \\
&- \frac12\sum_{i=1}^s\sum_{j=1}^s \lambda_i\lambda_j y_i y_j\,T(\vec x_i)\cdot T(\vec x_j)\Big)
\end{aligned}$$

s.t. $$\lambda_i \ge 0$$, $$i \in [\![1, s]\!]$$.

Two ways to compute it:

1. Compute $$T(\vec x_i)$$ and $$T(\vec x_j)$$ first, then the sum of $$T(\vec x_i)\cdot T(\vec x_j)$$.
2. Use a kernel $$T(\vec x_i)\cdot T(\vec x_j) = K(\vec x_i, \vec x_j)$$ directly, then the sum of $$K(\vec x_i, \vec x_j)$$.

A common choice: $$K(\vec x_i, \vec x_j) = (c + \vec x_i\cdot\vec x_j)^d$$.

Now take a $$T$$ that sends $$\vec x = (x_1, x_2)$$ to

$$\begin{aligned}
T(\vec x) = (&a_1x_1,\ a_1x_2,\ a_2x_1x_2,\ a_2x_1^2,\ a_2x_2^2, \\
&\dots,\ a_nx_1^n,\ a_nx_2^n,\ \dots),
\end{aligned}$$

so $$T : \mathbb{R}^2 \to \mathbb{R}^\infty$$.

- Way 1 cannot be done (infinitely many coordinates).
- Way 2 works with the RBF kernel:

$$K(\vec x_i, \vec x_j) = e^{-\gamma\lVert \vec x_i - \vec x_j\rVert^2}.$$

Expanding the square:

$$\begin{aligned}
K(\vec x_i, \vec x_j) &= C\,e^{\langle \vec x_i, \vec x_j\rangle}, \\
C &= \exp\Big[-\tfrac12\big(\lVert \vec x_i\rVert^2 + \lVert \vec x_j\rVert^2\big)\Big].
\end{aligned}$$

$$\begin{aligned}
K(\vec x_i, \vec x_j) &= C\sum_{n=0}^{\infty}\frac{(\vec x_i\cdot\vec x_j)^n}{n!} \\
&= C\sum_{n=0}^{\infty}\frac{K_{\text{poly}}(\vec x_i, \vec x_j)}{n!}.
\end{aligned}$$

So the RBF kernel is a weighted sum of polynomial kernels of every degree, i.e. an inner product in infinite dimensions.

*Note:* the expansion with this $$C$$ and exponent $$\langle \vec x_i, \vec x_j\rangle$$ corresponds to $$\gamma = \tfrac12$$; for general $$\gamma$$ the exponent is $$2\gamma\langle \vec x_i, \vec x_j\rangle$$ and $$C$$ has $$-\gamma$$ in place of $$-\tfrac12$$. Here $$K_{\text{poly}}$$ means $$(\vec x_i\cdot\vec x_j)^n$$.
