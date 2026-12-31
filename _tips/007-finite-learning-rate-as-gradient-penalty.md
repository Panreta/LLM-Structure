---
title: "Finite learning rate as gradient penalty"
topic: "Dynamics and optimization"
order: 7
type: pdf
file: "assets/tips/007.pdf"
pages: 2
note: "Su Jianlin shows, by a Taylor expansion of the difference equation, that gradient descent with learning rate γ follows the gradient flow of L + (γ/4)‖∇L‖², so a not-too-small learning rate implicitly adds a gradient penalty that helps generalization."
source: "Su Jianlin, kexue.fm/archives/7787 (Scientific Spaces), on the paper Implicit Gradient Regularization"
---

*Condensed from Su Jianlin, "Optimization algorithms from a dynamics view (5): why the learning rate should not be too small", Scientific Spaces, 2020-10-10, kexue.fm/archives/7787. It explains Google's paper* Implicit Gradient Regularization.

Why do we need a finite learning rate, neither too large nor too small? Too large diverges. Too small wastes steps, but if compute and time were free, would a tiny learning rate be fine? The paper says no: **a finite learning rate implicitly adds a gradient penalty** to training, and that penalty helps generalization. (Earlier posts showed that adversarial training is roughly a gradient penalty on the input, and that "Flooding" is roughly a gradient penalty on the parameters; both help generalization.)

### The direction of fastest descent

As in the rest of the series, view training as solving an ODE. With loss $$L(\theta)$$ and a path $$\theta(t)$$,

$$\frac{d}{dt}L(\theta(t))=\left\langle\nabla_\theta L(\theta(t)),\ \dot\theta(t)\right\rangle.$$

We want this negative. For fixed $$\lVert\dot\theta(t)\rVert$$, it is smallest along $$-\nabla_\theta L(\theta(t))$$. So simply set

$$\dot\theta(t)=-\nabla_\theta L(\theta(t))\triangleq -g(\theta(t)).\qquad(2)$$

### The regularizer hidden in the learning rate

We cannot solve (2) exactly; we iterate, e.g. with the Euler method:

$$\theta_{t+\gamma}=\theta_t-\gamma\,g(\theta_t).\qquad(3)$$

This is plain gradient descent with learning rate $$\gamma$$; it is a difference equation. The points $$\theta_\gamma,\theta_{2\gamma},\theta_{3\gamma},\dots$$ differ from the exact solution $$\theta(\gamma),\theta(2\gamma),\theta(3\gamma),\dots$$ of (2). To measure the gap, think of the iterates as the exact solution of a similar ODE with $$g(\theta(t))$$ replaced by some new $$\tilde g(\theta_t)$$, and compare $$\tilde g$$ with $$g$$.

Keeping terms up to first order in $$\gamma$$:

$$
\begin{aligned}
\tilde g(\theta_t)&=g(\theta_t)+\frac{\gamma}{4}\nabla_\theta\lVert g(\theta_t)\rVert^2\\
&=\nabla_\theta\left(L(\theta_t)+\frac{1}{4}\gamma\lVert\nabla_\theta L(\theta_t)\rVert^2\right).
\end{aligned}
$$

So gradient descent effectively adds the gradient-penalty term $$\frac14\gamma\lVert\nabla_\theta L(\theta)\rVert^2$$ to the loss. A gradient penalty pushes the model toward flatter regions, which helps generalization. As $$\gamma\to 0$$ this implicit penalty fades away.

**Conclusion: the learning rate should not be too small. A larger learning rate both speeds up convergence and improves generalization.** One could instead add the gradient penalty to the loss directly and use a tiny learning rate; in theory that works, and the paper calls it "explicit gradient regularization".

### From the difference equation to a differential equation

One could use ordinary perturbation methods; a neater way uses operator series. Expand $$\theta_{t+\gamma}$$ by Taylor:

$$\theta_{t+\gamma}=\theta_t+\gamma\dot\theta_t+\frac12\gamma^2\ddot\theta_t+\frac16\gamma^3\dddot\theta_t+\cdots$$

Write $$D$$ for $$d/dt$$. Then

$$
\begin{aligned}
\theta_{t+\gamma}&=\left(1+\gamma D+\tfrac12\gamma^2D^2+\tfrac16\gamma^3D^3+\cdots\right)\theta_t\\
&=e^{\gamma D}\theta_t.
\end{aligned}
$$

So the difference equation (3) reads

$$\left(e^{\gamma D}-1\right)\theta_t=-\gamma\,g(\theta_t).$$

Treating $$D$$ like a number,

$$
\begin{aligned}
D\theta_t&=-\gamma\left(\frac{D}{e^{\gamma D}-1}\right)g(\theta_t)\\
&=-\Big(1-\tfrac12\gamma D+\tfrac{1}{12}\gamma^2D^2\\
&\qquad-\tfrac{1}{720}\gamma^4D^4+\cdots\Big)g(\theta_t).
\end{aligned}
$$

The left side is $$\dot\theta_t$$, so the right side is $$-\tilde g(\theta_t)$$. To first order:

$$
\begin{aligned}
-\left(1-\tfrac12\gamma D\right)g(\theta_t)&=-g(\theta_t)+\frac12\gamma\frac{d}{dt}g(\theta_t)\\
&=-g(\theta_t)+\frac12\gamma\nabla_\theta g(\theta_t)\,\dot\theta_t.
\end{aligned}
$$

That is,

$$
\begin{aligned}
\dot\theta_t&=-g(\theta_t)+\tfrac12\gamma\nabla_\theta g(\theta_t)\,\dot\theta_t\\
&=-g(\theta_t)+\tfrac12\gamma\nabla_\theta g(\theta_t)\Big[-g(\theta_t)\\
&\qquad+\tfrac12\gamma\nabla_\theta g(\theta_t)\,\dot\theta_t\Big]\\
&=-g(\theta_t)-\tfrac12\gamma\nabla_\theta g(\theta_t)\,g(\theta_t)\quad\text{(drop 2nd order)}\\
&=-g(\theta_t)-\tfrac14\gamma\nabla_\theta\lVert g(\theta_t)\rVert^2.
\end{aligned}
$$

So to first order $$\tilde g(\theta_t)=g(\theta_t)+\frac14\gamma\nabla_\theta\lVert g(\theta_t)\rVert^2$$. (The last step uses $$g=\nabla_\theta L$$, so $$\nabla_\theta g$$ is the symmetric Hessian and $$\nabla_\theta g\,g=\frac12\nabla_\theta\lVert g\rVert^2$$.)

### Summary

Deep learning relies on gradient-based optimizers, and why they work so well is still not fully explained. Practitioners collect tricks (batch size, learning rate) without knowing why they work. "The learning rate should not be too small" is one such piece of common sense. This paper gives one explanation: a suitable, not too small, learning rate brings an implicit gradient penalty that helps the optimizer reach flatter regions.
