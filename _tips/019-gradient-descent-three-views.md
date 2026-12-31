---
title: "Gradient descent: three views"
topic: "Optimization"
order: 19
type: notes
note: "Shows the negative gradient is the steepest-descent direction via the directional derivative and Cauchy-Schwarz, that minimizing the L-smooth quadratic upper bound gives the step y = x_t - ∇f(x_t)/L_t, and that gradient descent is the Euler discretization of the gradient flow dx/dt = -∇f(x)."
---

# Gradient Descent

*Jason Freddie, 2025.6.6*

In this chapter we formulate the concept of gradient descent:

$$x_{t+1} = x_t - \eta_t \nabla f(x_t). \tag{1}$$

## 1. Calculus view

By the definition of the directional derivative: for $$f: \mathbb{R}^{n} \to \mathbb{R}$$, $$x, d \in \mathbb{R}^{n}$$, $$t > 0$$,

$$f'(x; d) = \lim_{t\to 0^{+}} \frac{f(x + t d) - f(x)}{t}.$$

We want a direction $$d^{*}$$ with $$f(x + t d^{*}) > f(x + t d)$$, so

$$\begin{aligned}
&\frac{f(x + t d^{*}) - f(x)}{t} > \frac{f(x + t d) - f(x)}{t} \\
&\overset{t\to 0}{\Longrightarrow}\; f'(x; d^{*}) > f'(x; d) \\
&\Longrightarrow\; \langle \nabla f(x), d^{*} \rangle > \langle \nabla f(x), d \rangle.
\end{aligned}$$

Notice $$\langle \nabla f(x), d \rangle \le \lVert \nabla f(x) \rVert\, \lVert d \rVert$$, with equality iff $$\nabla f(x) \parallel d$$, so $$d^{*} \parallel \nabla f(x)$$.

So choosing the negative gradient direction gives the fastest descent for a convex function!

*(A figure was included here in the original; the image file is not in the folder.)*

## 2. Descent lemma

For an $$L$$-smooth function,

$$\lVert \nabla f(x) - \nabla f(y) \rVert_{*} \le L \lVert x - y \rVert, \tag{2}$$

things become much easier.

*(A figure was included here in the original; the image file is not in the folder.)*

If we want to solve

$$\min_{y}\; f(x_t) + \langle \nabla f(x_t), y - x_t \rangle + \frac{L_t}{2} \lVert x_t - y \rVert^{2}, \tag{3}$$

setting the gradient to zero gives $$\nabla f(x_t) - L_t (x_t - y) = 0$$, so

$$y = x_t - \frac{\nabla f(x_t)}{L_t}, \quad \text{where } L_t \ge L.$$

## 3. Gradient flow

Consider solving for the trajectory

$$\frac{dx_t}{dt} = -\nabla f(x_t). \tag{4}$$

Discretizing the left-hand side gives

$$\frac{x_{t+\Delta t} - x_t}{\Delta t} = -\nabla f(x_t) \;\Rightarrow\; x_{t+\Delta t} = x_t - \Delta t\, \nabla f(x_t).$$
