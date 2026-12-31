---
title: "Free-particle path integral as Gaussians"
topic: "Physics"
order: 16
type: pdf
file: "assets/tips/016.pdf"
pages: 1
note: "Discretizes the free-particle path integral ∫Dx e^{iS[x]/ħ} over piecewise-linear paths, so Dx becomes dx_1...dx_{N-1}, the action becomes (m/2Δt)Σ(x_i - x_{i-1})², and the functional integral turns into a product of Gaussian integrals on R^{N-1}."
---

We want to measure the path integral of a free particle (no potential energy) from $$x_0$$ to $$x_f$$, that is

$$\int \mathrm{D}x\,\Phi[x], \tag{1}$$

where $$\Phi[x]$$ is a function of the path and $$\mathrm{D}x$$ is a measure (explained below).

### 1. Examine Dx

Assume the $$x$$-$$t$$ trajectory of the particle is piecewise linear: on a small time range we can interpolate the curve by a linear function. Take the partition $$\{x_0, x_1, \dots, x_N = x_f\}$$ of the curve. Then

$$\int_{x_0}^{x_f} \mathrm{D}x = \int_{\mathbb{R}} \cdots \int_{\mathbb{R}} dx_1 \cdots dx_{N-1}. \tag{2}$$

In math terms, I believe $$\int_{\mathbb{R}} dx_1$$ means: at time $$t_1$$, the total probability that the particle lands in the range $$dx_1$$. For example, the particle at time $$t_1$$ is in the range 3 to 3.1, where $$dx_1$$ is 3.1 − 3.

In this way we split the abstract measure into a product measure on $$\mathbb{R}^{N-1}$$.

### 2. Examine Φ[x]

Consider the total action of the particle:

$$S[x] = \int_{t_0}^{t_f} dt\,\Big\{\frac{1}{2}m\Big(\frac{dx}{dt}\Big)^2 - U(x(t))\Big\}. \tag{3}$$

Since it is a free particle, $$U(x) = 0$$. As far as I know, the probability of a particle being somewhere is related to its energy, so here we define

$$\Phi[x] = e^{\,i\frac{S[x]}{\hbar}}. \tag{4}$$

### 3. Exact computation

Since the path is piecewise linear, the particle has constant velocity on each piece $$x_i - x_{i+1}$$. So (3) simplifies to

$$S[x] = \frac{m}{2\Delta t}\Big((x_1-x_0)^2 + \dots + (x_f - x_{N-1})^2\Big). \tag{5}$$

Combine (2) and (5). If Fubini's theorem applies, we can swap the integrals and get a product of $$N-1$$ integrals:

$$\begin{aligned}
\int_{x_0}^{x_f} \mathrm{D}x\,\Phi[x] = &\prod_{i\in[N-1]} \int_{\mathbb{R}} dx_i\,\frac{m}{2\Delta t}(x_i - x_{i-1})^2 \\
&\times \frac{m}{2\Delta t}(x_f - x_{N-1})^2.
\end{aligned} \tag{6}$$

It is not hard to see that each integral is a Gaussian integral, which solves the problem.

*Note:* in (6) each factor should be the exponential $$e^{\frac{i}{\hbar}\frac{m}{2\Delta t}(x_i - x_{i-1})^2}$$, not the bare quadratic; only then is it a Gaussian integral. Also the integrals are coupled through neighbouring $$x_i$$, so they are done one after another rather than as a plain product.

**Remark 1.** From the Gaussian integrals we get the intuition that we are measuring each linear path of the particle under a Gaussian measure; I believe the theory of Gaussian processes does something similar. Either way, we have turned a functional integral into an integral on Euclidean space.
