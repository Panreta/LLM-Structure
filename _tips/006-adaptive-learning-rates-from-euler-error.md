---
title: "Adaptive learning rates from Euler error"
topic: "Dynamics and optimization"
order: 6
type: pdf
file: "assets/tips/006.pdf"
pages: 4
note: "Su Jianlin explains RMSprop as holding the Euler step size γ times the gradient magnitude at a fixed value, so the learning rate γ = γ̃ / (gradient magnitude) is set by the gradient, with a moving average of squared gradients for stability."
source: "Su Jianlin, spaces.ac.cn/archives/6234 (Scientific Spaces)"
---

*Condensed from Su Jianlin, "Optimization algorithms from a dynamics view (2): adaptive learning rates", Scientific Spaces, 2018-12-20, spaces.ac.cn/archives/6234.*

Part 1 showed that SGD matches a numerical method for an ODE. This part uses the same idea to explain adaptive learning rates.

### RMSprop

Plain gradient descent:

$$\theta_{n+1}=\theta_n-\gamma\nabla_\theta L(\theta_n),\qquad(1)$$

with a hand-tuned learning rate $$\gamma$$. RMSprop, the base of Adam:

$$
\begin{aligned}
g_{n+1}&=\nabla_\theta L(\theta_n)\\
G_{n+1}&=\lambda G_n+(1-\lambda)\,g_{n+1}\otimes g_{n+1}\\
\theta_{n+1}&=\theta_n-\frac{\tilde\gamma}{\sqrt{G_{n+1}+\epsilon}}\otimes g_{n+1}
\end{aligned}\qquad(2)
$$

Compared with SGD, the scalar learning rate is replaced by a vector

$$\gamma=\frac{\tilde\gamma}{\sqrt{G_{n+1}+\epsilon}},\qquad(3)$$

one learning rate per parameter component. $$G_{n+1}$$ is a moving average of squared gradients. The moving average only makes training smoother; the real adjustment comes from the gradient itself: **the learning rate is set by the size of the gradient.**

### Why use the gradient to set the learning rate?

**Minima and the ODE.** In one dimension, to find a minimum of $$L(\theta)$$, introduce a virtual time $$t$$:

$$\frac{d\theta}{dt}=\dot\theta=-L'(\theta).\qquad(4)$$

A minimum of $$L$$ is a stable fixed point. From any $$\theta_0$$, solving this ODE should converge to it. The Euler method approximates $$\dot\theta$$ by $$(\theta_{t+\gamma}-\theta_t)/\gamma$$:

$$\frac{\theta_{t+\gamma}-\theta_t}{\gamma}=-L'(\theta_t),\qquad(5)$$

$$\theta_{t+\gamma}=\theta_t-\gamma L'(\theta_t).\qquad(6)$$

This is gradient descent, with $$\theta_{t+\gamma}$$ as $$\theta_{n+1}$$ and $$\theta_t$$ as $$\theta_n$$: each step moves time forward by $$\gamma$$.

**Choosing the step.** A smaller $$\gamma$$ is more accurate but needs more steps. The best choice: **just enough at each step**. How do we know it is enough? By Taylor's theorem,

$$\theta_{t+\gamma}=\theta_t+\gamma\dot\theta_t+O(\gamma^2),\qquad(7)$$

and with $$\dot\theta=-L'(\theta)$$,

$$\theta_{t+\gamma}=\theta_t-\gamma L'(\theta_t)+O(\gamma^2).\qquad(8)$$

For small $$\gamma$$ we expect the error $$O(\gamma^2)<\gamma\,\lvert L'(\theta_t)\rvert$$. So under some conditions $$\gamma\,\lvert L'(\theta_t)\rvert$$ itself measures the error. Keep it bounded:

$$\gamma\,\lvert L'(\theta_t)\rvert\le\tilde\gamma,\qquad(9)$$

with a constant $$\tilde\gamma$$. Even simpler, set $$\gamma\,\lvert L'(\theta_t)\rvert=\tilde\gamma$$ (ignoring $$L'(\theta_t)=0$$ for now):

$$\gamma=\frac{\tilde\gamma}{\lvert L'(\theta_t)\rvert}.\qquad(10)$$

Now the gradient sets the learning rate.

### Moving average

Plugging (10) into the update gives

$$\theta_{t+\tilde\gamma/\lvert L'(\theta_t)\rvert}=\theta_t-\tilde\gamma\cdot\operatorname{sign}\left[L'(\theta_t)\right].\qquad(11)$$

Only the sign of the gradient is used, so each step moves $$\theta$$ a fixed length. Is that wasteful? As an ODE solver it is fine: the solution is a path $$(t,\theta(t))$$, and here the roles of $$t$$ and $$\theta$$ are swapped, $$\theta$$ moves evenly while $$t$$ does not. But for optimization, fixed-length moves are like grid search, too slow.

To fix this while still letting the gradient set the rate, take a moving average:

$$
\begin{aligned}
G_{t+\tilde\gamma}&=\lambda G_t+(1-\lambda)\lvert L'(\theta_t)\rvert^2\\
\gamma&=\frac{\tilde\gamma}{\sqrt{G_{t+\tilde\gamma}+\epsilon}}\\
\theta_{t+\gamma}&=\theta_t-\gamma L'(\theta_t)
\end{aligned}\qquad(12)
$$

$$\lambda$$ is a constant close to but below 1. Then $$G_t$$ is fairly stable over a range, yet still keeps the character of $$L'(\theta_t)$$. Writing indices as $$n,n+1$$:

$$
\begin{aligned}
G_{n+1}&=\lambda G_n+(1-\lambda)\lvert L'(\theta_n)\rvert^2\\
\gamma&=\frac{\tilde\gamma}{\sqrt{G_{n+1}+\epsilon}}\\
\theta_{n+1}&=\theta_n-\gamma L'(\theta_n)
\end{aligned}\qquad(13)
$$

This is RMSprop. One more reason for the moving average: we want the mean of the squared gradient over the full data, but each step sees one mini-batch, so each estimate is biased; averaging partly corrects this.

### Higher dimensions

There are at least two reasonable ways to generalize (13). Use the total gradient norm:

$$
\begin{aligned}
G_{n+1}&=\lambda G_n+(1-\lambda)\lVert\nabla_\theta L(\theta_n)\rVert^2\\
\gamma&=\frac{\tilde\gamma}{\sqrt{G_{n+1}+\epsilon}}\\
\theta_{n+1}&=\theta_n-\gamma\nabla_\theta L(\theta_n)
\end{aligned}\qquad(14)
$$

or accumulate each component separately:

$$
\begin{aligned}
G_{n+1}&=\lambda G_n\\
&\quad+(1-\lambda)\big(\nabla_\theta L(\theta_n)\otimes\nabla_\theta L(\theta_n)\big)\\
\gamma&=\frac{\tilde\gamma}{\sqrt{G_{n+1}+\epsilon}}\\
\theta_{n+1}&=\theta_n-\gamma\otimes\nabla_\theta L(\theta_n)
\end{aligned}\qquad(15)
$$

(14) keeps a **scalar learning rate**; (15) makes the **learning rate a vector**, a different rate for each parameter. In strict theory, (14) is more rigorous; in experiments, (15) works better. "RMSprop" usually means (15). Some SGD fans complain that a vector learning rate changes the gradient direction and hurts results; they may want to try (14).

### Conclusion

From the angle of error control in ODE solving, this gives one reading of adaptive learning rates (RMSprop). Adam is RMSprop plus momentum. Treating optimization as solving an ODE turns it into a dynamics problem: a physical, intuitive (if not rigorous) view, which also lets us borrow results from ODE theory.
