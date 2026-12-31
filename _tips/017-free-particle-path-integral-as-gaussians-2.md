---
title: "Free-particle path integral as Gaussians"
topic: "Physics"
order: 17
type: notes
note: "Discretizes the free-particle path integral ∫Dx e^{iS[x]/ħ} over piecewise-linear paths, so Dx becomes dx_1...dx_{N-1}, the action becomes (m/2Δt)Σ(x_i - x_{i-1})², and the functional integral turns into a product of Gaussian integrals on R^{N-1}."
---

# Path integral of a free particle

We want to measure the path integral of a free particle (no potential energy) from $$x_0$$ to $$x_f$$, that is, to measure

$$\int \mathcal{D}x\, \Phi[x], \tag{1}$$

where $$\Phi[x]$$ is a function of the path and $$\mathcal{D}x$$ is a measure (explained later).

## 1. Examine $$\mathcal{D}x$$

Assume the $$x$$–$$t$$ trajectory of the particle is piecewise linear, which means we can use a linear function to interpolate the curve in a small time range. Take a partition of the curve $$\{x_0, x_1, \ldots, x_N = x_f\}$$. We get

$$\int_{x_0}^{x_f} \mathcal{D}x = \int_{\mathbb{R}} \cdots \int_{\mathbb{R}} dx_1 \cdots dx_{N-1}. \tag{2}$$

In math, I believe $$\int_{\mathbb{R}} dx_1$$ means: at time $$t_1$$, the sum of the probability that the particle reaches the range $$dx_1$$. For example, the particle at time $$t_1$$ is in the range 3 to 3.1, where $$dx_1$$ is 3.1 − 3.

In this way we split this abstract measure into a product measure on the space $$\mathbb{R}^{N-1}$$.

## 2. Examine $$\Phi[x]$$

Consider the total action of the particle:

$$S[x] = \int_{t_0}^{t_f} dt \left\{ \frac{1}{2} m \left( \frac{dx}{dt} \right)^{2} - U\bigl(x(t)\bigr) \right\}. \tag{3}$$

Since it is a free particle, $$U(x) = 0$$. As far as I know, the probability that a particle is in some place is related to its energy, so here we define

$$\Phi[x] = e^{\,i S[x]/\hbar}. \tag{4}$$

## 3. Exact computation

Since we assume the path is piecewise linear, on each piece $$x_i \to x_{i+1}$$ the particle has constant velocity, so (3) simplifies to

$$S[x] = \frac{m}{2\Delta t} \Bigl( (x_1 - x_0)^{2} + \cdots + (x_f - x_{N-1})^{2} \Bigr). \tag{5}$$

Combining (2) and (5), if Fubini's theorem applies we can interchange the integrals to get a product of $$N-1$$ integrals:

$$\begin{aligned}
\int_{x_0}^{x_f} \mathcal{D}x\, \Phi[x]
&= \prod_{i\in[N-1]} \int_{\mathbb{R}} dx_i\, \frac{m}{2\Delta t} (x_i - x_{i-1})^{2} \\
&\quad \times \frac{m}{2\Delta t} (x_f - x_{N-1})^{2}.
\end{aligned} \tag{6}$$

It is not hard to see that each integral is a Gaussian integral, which solves the problem.

**Remark.** From the Gaussian integrals we get the intuition that we are really measuring each linear path of the particle under a Gaussian measure; I believe the theory of Gaussian processes does something similar. Anyway, we have turned a functional integral into an integral on Euclidean space!

*(Note: as written in the source, (6) shows the quadratic terms of the action rather than the factors $$e^{\,i m (x_i - x_{i-1})^{2}/(2\hbar\Delta t)}$$; the Gaussian-integral conclusion refers to those exponential factors.)*
