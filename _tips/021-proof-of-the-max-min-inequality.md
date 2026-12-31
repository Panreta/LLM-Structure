---
title: "Proof of the max-min inequality"
topic: "Optimization"
order: 21
type: image
file: "assets/tips/021.png"
note: "Proves sup_y inf_x g(x,y) ≤ inf_x sup_y g(x,y) by chaining inf_x g(x,ỹ) ≤ g(x̃,ỹ) ≤ sup_y g(x̃,y), then taking sup over y on the left and inf over x on the right."
source: "Math Stack Exchange question 'Proof of Max-Min Inequality'"
---

A proof of the max-min inequality (from a Math Stack Exchange question, "Proof of Max-Min Inequality").

Given $$g : X \times Y \to \mathbb{R}$$, for any $$\tilde x \in X$$, $$\tilde y \in Y$$:

$$\inf_{x\in X} g(x,\tilde y) \le g(\tilde x,\tilde y) \le \sup_{y\in Y} g(\tilde x, y).$$

So for arbitrary $$x \in X$$, $$y \in Y$$:

$$\inf_{x\in X} g(x,y) \le \sup_{y\in Y} g(x,y).$$

Taking the supremum over all $$y \in Y$$ leaves the right-hand side unchanged, so

$$\sup_{y\in Y}\Big(\inf_{x\in X} g(x,y)\Big) \le \sup_{y\in Y} g(x,y).$$

Finally, taking the infimum over all $$x \in X$$ gives the result:

$$\sup_{y\in Y}\Big(\inf_{x\in X} g(x,y)\Big) \le \inf_{x\in X}\Big(\sup_{y\in Y} g(x,y)\Big).$$
