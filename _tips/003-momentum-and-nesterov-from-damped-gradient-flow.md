---
title: "Momentum and Nesterov from damped gradient flow"
topic: "Dynamics and optimization"
order: 3
type: pdf
file: "assets/tips/003.pdf"
pages: 2
note: "Starting from gradient flow dx/dt = -∇f(x), it adds a damped second-order term x'' + λx' = -∇f(x) and discretizes it with central differences to get heavy-ball momentum (v_{t+1} = βv_t - α∇f(x_t)), and an implicit midpoint scheme to get Nesterov momentum."
source: "follows Su Jianlin's (kexue.fm) dynamics view of optimizers"
---

### 1. Vanilla gradient and the improvement

Let the result of some ML algorithm be $$x_t\in\mathbb{R}^n$$, where $$t$$ is the time step. Let $$f:\mathbb{R}^n\to\mathbb{R}$$ be the differentiable loss. We want the loss to decrease over time:

$$
\begin{aligned}
&\frac{df(x_t)}{dt}\le 0\\
\Rightarrow\ &0\le\left\langle -\nabla f(x_t),\frac{dx_t}{dt}\right\rangle\\
&\quad\le\lVert -\nabla f(x_t)\rVert\,\left\lVert\frac{dx_t}{dt}\right\rVert.
\end{aligned}
$$

Cauchy–Schwarz is an equality iff

$$\frac{dx_t}{dt}=-\eta\nabla f(x_t).\qquad(1)$$

With $$\eta=1$$: $$x_{t+1}-x_t=-\gamma\nabla f(x_t)$$. This is vanilla gradient descent.

As Su Jianlin says, SGD and GD have no remarkable difference, so we go back to the dynamics of (1).

Consider

$$\underbrace{\frac{d^2x_t}{dt^2}}_{a}+\lambda\frac{dx_t}{dt}=-\nabla f(x_t),\quad \lambda>0.\qquad(2)$$

Both (1) and (2) have the same fixed point $$x_t=0$$.

*Note:* the fixed point is where $$\nabla f(x_t)=0$$ (with zero velocity), not $$x_t=0$$ in general.

Intuitively, Newton's second law links force and acceleration, the second derivative of position. So (2) is Newton's second law with a damping force.

A central difference gives $$O(\gamma^2)$$ accuracy:

$$
\begin{aligned}
&\frac{x_{t+1}-2x_t+x_{t-1}}{\gamma^2}+\lambda\frac{x_{t+1}-x_{t-1}}{2\gamma}\\
&=-\nabla f(x_t).\qquad(3)
\end{aligned}
$$

Put $$v_{t+1}=x_{t+1}-x_t$$. Then

$$
v_{t+1}=\frac{\frac{1}{\gamma^2}-\frac{\lambda}{2\gamma}}{\frac{1}{\gamma^2}+\frac{\lambda}{2\gamma}}\,v_t-\frac{\nabla f(x_t)}{\frac{1}{\gamma^2}+\frac{\lambda}{2\gamma}}.\qquad(4)
$$

Choose

$$\beta:=\frac{\frac{1}{\gamma^2}-\frac{\lambda}{2\gamma}}{\frac{1}{\gamma^2}+\frac{\lambda}{2\gamma}},\qquad \alpha=\frac{1}{\gamma^2}+\frac{\lambda}{2\gamma}.$$

*Note:* to match (4), it should be $$\alpha=1\big/\left(\frac{1}{\gamma^2}+\frac{\lambda}{2\gamma}\right)$$, which gives $$\alpha\approx\gamma^2$$ as used in Remark 1.

$$
\begin{cases}
v_{t+1}=\beta v_n-\alpha\nabla f(x_t),\\
x_{t+1}=v_{t+1}+x_t.
\end{cases}\qquad(5)
$$

*Note:* $$v_n$$ in (5) means $$v_t$$.

This is GD with momentum.

**Remark 1.** Momentum GD has step $$\gamma\approx\sqrt\alpha$$. Since $$\gamma\ll 1$$, $$\sqrt\alpha>\alpha$$. So momentum GD has more accuracy and also a larger step.

**Remark 2.** As $$\gamma\to 0$$, $$\sqrt\alpha\to\gamma$$ and $$\beta\approx 1-\frac{\lambda\sqrt\alpha}{2}\approx 1-\lambda\sqrt\alpha$$. Since it is quite small, the factor 0.5 is not needed. One can also find the closed form $$\gamma(\alpha)$$ and put it back into $$\beta$$ to get the same result.

*Note:* the first-order expansion is directly $$\beta=\frac{1-\lambda\gamma/2}{1+\lambda\gamma/2}\approx 1-\lambda\gamma$$; the middle step with $$\tfrac12$$ is not right.

### Nesterov momentum

Besides the explicit scheme, there is an implicit one:

$$
\begin{aligned}
\frac{x_{t+1}-2x_t+x_{t-1}}{\gamma^2}=&-\lambda\frac{x_t-x_{t-1}}{\gamma}\\
&-\nabla f\!\left(\frac{x_{t+1}+x_t}{2}\right).\qquad(6)
\end{aligned}
$$

Again with $$v_{t+1}=x_{t+1}-x_t$$, $$\beta=1-\lambda\gamma$$, $$\alpha=\gamma^2$$:

$$
\begin{aligned}
v_{t+1}&=\beta v_t-\alpha\nabla f\!\left(\tfrac{x_{t+1}+x_t}{2}\right)\\
&\approx\beta v_t-\alpha\nabla f\!\left(\tfrac{x_t+\beta v_t+x_t}{2}\right),\\
x_{t+1}&=x_t+v_{t-1}.\qquad(7)
\end{aligned}
$$

*Note:* the last line should read $$x_{t+1}=x_t+v_{t+1}$$.

Back to the implicit form: numerically it is unconditionally stable.
