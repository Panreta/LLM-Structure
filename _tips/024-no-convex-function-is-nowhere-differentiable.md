---
title: "No convex function is nowhere differentiable"
topic: "Optimization"
order: 24
type: image
file: "assets/tips/024.png"
note: "Five-step outline (in Chinese) that a convex function on an open interval has one-sided derivatives with f'_-(x) ≤ f'_+(x), these are monotone, the jump intervals at non-differentiable points are disjoint, so the non-differentiable set is at most countable and f is differentiable almost everywhere."
---

Translated from an online answer.

First, the simplest one-variable convex functions are defined on an **open interval** $$I \subset \mathbb{R}$$; take this case as the example.

Conclusion first: there is no convex function that is nowhere differentiable.

Outline of the proof:

1. Show: at every $$x \in I$$, the left derivative $$f'_-(x)$$ and the right derivative $$f'_+(x)$$ of the convex function $$f(x)$$ both exist, and $$f'_-(x) \le f'_+(x)$$.
2. Show: for any $$x_1, x_2 \in I$$ with $$x_1 < x_2$$, $$f'_+(x_1) \le f'_-(x_2)$$.
3. Show: if some point $$x_0 \in I$$ has $$f'_-(x_0) \ne f'_+(x_0)$$, then the open interval $$\big(f'_-(x_0),\, f'_+(x_0)\big)$$ contains no value of $$f'_-(x)$$ or $$f'_+(x)$$.
4. Show: if there are **several points** where the left and right derivatives of $$f(x)$$ differ (that is, where $$f$$ is **not differentiable**), then the **open intervals** they define (the ones from step 3) are pairwise disjoint.
5. Show: the set of points where $$f(x)$$ is not differentiable is **at most countable**, so $$f(x)$$ must have infinitely many points where it is differentiable.

PS: in fact we have shown more than "no convex function is **nowhere differentiable**": every convex function is either **differentiable** on its domain or **differentiable almost everywhere**.
