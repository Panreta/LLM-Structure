---
title: "Convex functions differentiable almost everywhere"
topic: "Optimization"
order: 23
type: image
file: "assets/tips/023.jpg"
note: "Continues the homework: the gaps (φ'_-(x), φ'_+(x)) at non-differentiable points are disjoint open intervals because the one-sided derivative is nondecreasing, so each holds a distinct rational and the non-differentiable set is countable; also max over the simplex of yᵀx equals max_i x_i."
---

Continuation of the homework in tip 22, part (4): $$\varphi : (a,b) \to \mathbb{R}$$ convex.

### Step 2 (end)

From $$\varphi(x_1+h) + \varphi(x_2-h) \le \varphi(x_1) + \varphi(x_2)$$:

$$\frac{\varphi(x_1+h) - \varphi(x_1)}{h} \le \frac{\varphi(x_2) - \varphi(x_2-h)}{h}.$$

Let $$h \to 0$$: $$\varphi'_+(x_1) \le \varphi'_-(x_2)$$ for $$x_1 < x_2$$.

### Step 3: the gaps do not overlap

Want to show: if some $$x_0 \in (a,b)$$ has $$f'_-(x_0) \ne f'_+(x_0)$$, then for every other $$x \in (a,b)$$,

$$f'_+(x),\ f'_-(x) \notin \big(f'_-(x_0),\, f'_+(x_0)\big).$$

By steps 1 and 2, the function

$$\psi(x) \triangleq \begin{cases} \varphi'_+ & \text{exists at } x \\ \varphi'_- & \text{exists at } x \end{cases}$$

is monotone and non-decreasing.

Suppose some $$\hat x$$ has $$\varphi'_-(\hat x) \in \big(\varphi'_-(x_0), \varphi'_+(x_0)\big)$$ (we proved $$\varphi'_-(x_0) \le \varphi'_+(x_0)$$ before).

- If $$\hat x < x_0$$, then $$\psi(\hat x) < \varphi'(x_0)$$, so $$\psi(\hat x) \notin \big(\varphi'_-(x_0), \varphi'_+(x_0)\big)$$.
- The same holds for $$\hat x > x_0$$.

So for all $$\hat x \in (a,b)$$, $$\psi(\hat x) \notin \big(\varphi'_-(x_0), \varphi'_+(x_0)\big)$$.

### Step 4: a map into disjoint intervals

By step 3, define $$\psi : (a,b) \to I$$, where

$$I = \bigcup_{x\in\Sigma} \big(\varphi'_-(x), \varphi'_+(x)\big),$$

and $$\Sigma$$ is the set of all non-differentiable points of $$\varphi$$ in $$(a,b)$$. By step 3, for $$x_1 \ne x_2$$:

$$\big(\varphi'_-(x_1), \varphi'_+(x_1)\big) \cap \big(\varphi'_-(x_2), \varphi'_+(x_2)\big) = \emptyset.$$

### Step 5: countability

Since $$\Sigma$$ is not dense in $$(a,b)$$ (otherwise the non-decreasing property can't be preserved), choose $$T = \mathbb{Q} \cap (a,b)$$ and

$$B = \bigcup_{x\in T} B_{r_i}(x_i),$$

choosing the $$r_i$$ so that the balls $$B_{r_j}(x_j)$$ and $$B_{r_i}(x_i)$$ are pairwise disjoint. Then $$\Sigma \subseteq B$$, hence $$\Sigma$$ is countable.

*Note:* the step "$$\Sigma$$ is not dense" is not right in general: a convex function can have a dense countable set of kinks. The standard finish is to pick a distinct rational inside each disjoint open interval $$\big(\varphi'_-(x), \varphi'_+(x)\big)$$, which gives an injection from $$\Sigma$$ into $$\mathbb{Q}$$.

### Part 6

For $$y$$ in the simplex $$\Delta_n$$:

$$\begin{aligned}
\max_{y\in\Delta_n} y^T x &= \max_{y\in\Delta_n} \sum_{i=1}^n x_i y_i \\
&= \max\{x_1,\dots,x_n\}\cdot\sum_{i=1}^n y_i \\
&= \max\{x_1,\dots,x_n\}.
\end{aligned}$$

*Note:* the middle step is really "$$\le$$", with equality when all weight is put on the largest $$x_i$$.

Part 7 is left blank on the page.
