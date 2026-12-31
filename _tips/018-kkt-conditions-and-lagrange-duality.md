---
title: "KKT conditions and Lagrange duality"
topic: "Optimization"
order: 18
type: pdf
file: "assets/tips/018.pdf"
pages: 3
note: "Goes from Lagrange multipliers to the primal problem as min_x max_{λ≥0,ν} L(x,λ,ν), the concave dual function g(λ,ν) = min_x L, weak duality p* ≥ d*, a picture of the (t,u) image sets, Slater's condition for strong duality, and the four KKT conditions including complementary slackness λ_i g_i(x*) = 0."
---

### 1. Lead-in: Lagrange multiplier method

$$\min f(x) \quad \text{s.t. } y = g(x) \;\Longrightarrow\; L(x,y) = f(x,y) + \lambda\,[y - g(x)].$$

Then solve $$\nabla L = 0$$.

In general:

$$\begin{aligned}
&\min_{x\in\mathbb{R}^n} f(x) \\
&\text{s.t. } g_i(x) = a_i^T x + b_i \le 0, \\
&\quad i \in [\![1,m]\!],\ a_i \in \mathbb{R}^n,\ b \in \mathbb{R}.
\end{aligned}$$

With $$L(x,\lambda) = f(x) + \sum \lambda_i g_i(x)$$: if $$(x^*,\lambda^*)$$ attains the max, then $$\nabla L(x^*,\lambda^*) = 0$$.

**Remark.** For every $$\lambda_i \ge 0$$:

- $$\lambda_i = 0$$: $$g_i(x)$$ is a slack condition;
- $$\lambda_i > 0$$: $$g_i(x)$$ is a "compact" (tight) condition.

### 2. Dual problem

Primal problem (P):

$$\begin{aligned}
&\min_{x\in\mathbb{R}^n} f_0(x) \\
&\text{s.t. } g_i(x) \le 0,\ i \in [\![1,m]\!], \\
&\quad\ \ h_i(x) = 0,\ i \in [\![1,q]\!].
\end{aligned}$$

With

$$L(x,\lambda,\nu) = f_0(x) + \sum \lambda_i g_i(x) + \sum \nu_i h_i(x),$$

(P) is equivalent to

$$\min_x \max_{\lambda,\nu} L(x,\lambda,\nu) \quad \text{s.t. } \lambda \succeq 0 \ (\text{all } \lambda_i \ge 0).$$

**Proof of equivalence.** Let $$D$$ be the feasible set.

1. If $$x \notin D$$: some $$g_i(x) > 0$$, take $$\lambda_i > 0$$ large, so $$\max_{\lambda,\nu} L(x,\lambda,\nu) = f_0(x) + \infty = \infty$$.
2. If $$x \in D$$: $$\max_{\lambda,\nu} L(x,\lambda,\nu) = f_0(x)$$. $$\square$$

Dual function, with $$x^* = \arg\min L$$:

$$\begin{aligned}
g(\lambda,\nu) &= \min_x L(x,\lambda,\nu) \\
&= f(x^*) + \sum \lambda_i g_i(x^*) + \sum \nu_i h_i(x^*).
\end{aligned}$$

It is concave (this can be proved).

Dual problem (D):

$$\max_{\lambda,\nu} g(\lambda,\nu) \quad \text{s.t. } \nabla_x L(x,\lambda,\nu) = 0,\ \lambda \succeq 0.$$

Compare:

$$\begin{aligned}
p^* &\triangleq \min_x \max_{\lambda,\nu} L(x,\lambda,\nu) \quad (\lambda \succeq 0) \\
&\ge \max_{\lambda,\nu} \min_x L(x,\lambda,\nu) \triangleq d^*.
\end{aligned}$$

The inequality $$\ge$$ is weak duality; equality "=" is strong duality.

### 3. Lagrange dual function as a picture

$$\begin{aligned}
L(x,\lambda) &= f_0(x) + \sum \lambda_i g_i(x) \triangleq t + \lambda^T u, \\
t &= f_0(x),\quad u = (g_1(x),\dots,g_m(x)).
\end{aligned}$$

Feasible set of (P), with $$D = \{x : g_i(x) \le 0,\ h_i(x) = 0\}$$:

$$G_1 = \{(t,u) : t = f_0(x),\ u_i = g_i(x),\ x \in D\}.$$

For (D), all $$x$$ are allowed:

$$G_2 = \{(t,u) : t = f_0(x),\ u_i = g_i(x),\ x \in \mathbb{R}^n\}.$$

The two problems become

$$\begin{aligned}
\text{(P)}:&\ \min\{\,t : (t,u) \in G_1,\ u \le 0\,\}, \\
\text{(D)}:&\ \max_\lambda \min\{\,t + \lambda^T u : (t,u) \in G_2,\ \lambda \succeq 0\,\}.
\end{aligned}$$

Visualize:

<figure class="tip-fig">
<svg viewBox="0 0 480 330" role="img" aria-label="Image set G2 in the (u, t) plane, its part G1 with u at most 0, primal value p star, and a supporting line t plus lambda u equal to g of lambda below it">
<defs><clipPath id="tip18-left"><rect x="0" y="0" width="240" height="330"/></clipPath></defs>
<line x1="30" y1="300" x2="460" y2="300" stroke="currentColor"/>
<polyline points="452,295 460,300 452,305" fill="none" stroke="currentColor"/>
<line x1="240" y1="320" x2="240" y2="20" stroke="currentColor"/>
<polyline points="235,28 240,20 245,28" fill="none" stroke="currentColor"/>
<text x="448" y="322" font-size="15" fill="currentColor">u</text>
<text x="248" y="30" font-size="15" fill="currentColor">t</text>
<ellipse cx="260" cy="140" rx="140" ry="75" fill="none" stroke="currentColor" stroke-width="1.6"/>
<ellipse cx="260" cy="140" rx="140" ry="75" class="soft" fill="currentColor" fill-opacity="0.15" clip-path="url(#tip18-left)"/>
<text x="160" y="125" font-size="16" fill="currentColor">G₁</text>
<text x="330" y="125" font-size="16" fill="currentColor">G₂</text>
<circle cx="240" cy="214.2" r="4" class="acc" fill="currentColor"/>
<text x="248" y="210" font-size="14" class="acc" fill="currentColor">p*</text>
<line x1="70" y1="147.6" x2="360" y2="292.6" class="warm" stroke="currentColor" stroke-width="1.6"/>
<circle cx="240" cy="232.5" r="4" class="warm" fill="currentColor"/>
<text x="248" y="250" font-size="14" class="warm" fill="currentColor">g(λ) ≤ p*</text>
<text x="290" y="285" font-size="14" class="warm" fill="currentColor">t + λu = g(λ)</text>
</svg>
<figcaption>G₁ is the part of G₂ with u ≤ 0; a supporting line of slope −λ cuts the t-axis at g(λ), below p*.</figcaption>
</figure>

**Theorem (strong duality).** If a convex problem ($$f_0$$ convex, constraints convex) satisfies Slater's condition, then strong duality holds.

**Slater's condition:**

$$\exists\, x \in \operatorname{relint}(D) \ \text{ s.t. } g_i(x) < 0,\ Ax = b.$$

That is, the feasible set has at least one (relative) interior point.

<figure class="tip-fig">
<svg viewBox="0 0 480 170" role="img" aria-label="A convex region with one marked interior point">
<path d="M 170 40 C 230 10, 320 20, 330 75 C 340 130, 260 155, 200 140 C 140 125, 120 70, 170 40 Z" class="soft" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.6"/>
<circle cx="235" cy="85" r="4" class="acc" fill="currentColor"/>
<text x="245" y="90" font-size="14" fill="currentColor">x (interior)</text>
<text x="345" y="60" font-size="14" fill="currentColor">D</text>
</svg>
<figcaption>Slater: at least one strictly feasible interior point.</figcaption>
</figure>

**Theorem (strong duality and KKT).** If a convex problem has strong duality, then it satisfies KKT.

### 4. KKT conditions (definition)

1. Primal feasibility: $$g_i(x) \le 0$$, $$h_i(x) = 0$$.
2. Dual feasibility: $$\nabla_x L(x,\lambda,\nu) = 0$$, $$\lambda \succeq 0$$.
3. Both primal and dual reach their optimal solutions (strong duality).
4. Complementary slackness: $$\lambda_i g_i(x^*) = 0$$. Since $$\lambda_i \ge 0$$:
   - $$\lambda_i = 0 \Rightarrow \lambda_i g_i(x^*) = 0$$;
   - $$\lambda_i > 0 \Rightarrow g_i(x^*) = 0 \Rightarrow \lambda_i g_i(x^*) = 0$$.

*Note:* in part 1, the stationary point of $$L$$ is a minimum in $$x$$ (the note says "take max").
