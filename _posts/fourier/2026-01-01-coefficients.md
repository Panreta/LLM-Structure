---
title: Fourier coefficients
order: 3
tex: '\begin{gathered} g(\theta) = f(e^{i\theta}) = \sum_{n \ge 0} c_n e^{in\theta} \\ c_n = \frac{1}{2\pi}\int_0^{2\pi} g(\theta)\, e^{-in\theta}\, d\theta \end{gathered}'
---
This is the fix-$$r$$ slice of the previous block, at $$r = 1$$. Assume the series still converges on the unit circle (for example $$\sum \lvert a_n\rvert  < \infty$$). Then

$$g(\theta) := f(e^{i\theta}) = \sum_{n \ge 0} c_n e^{in\theta}, \qquad c_n = a_n$$

is a **$$2\pi$$-periodic function** of the angle, written as a sum of pure rotations. This is a Fourier series. The Taylor coefficients are its Fourier coefficients.

**Getting a coefficient back.** The rotations are orthogonal:

$$\frac{1}{2\pi}\int_0^{2\pi} e^{ik\theta}\, e^{-in\theta}\, d\theta = \frac{1}{2\pi}\int_0^{2\pi} e^{i(k - n)\theta}\, d\theta = \begin{cases} 1 & k = n \\ 0 & k \ne n \end{cases}$$

since a rod turning a whole number $$k - n \ne 0$$ of times averages to $$0$$. Multiply the series by $$e^{-in\theta}$$ and average over one turn: every term dies except $$c_n$$,

$$c_n = \frac{1}{2\pi}\int_0^{2\pi} g(\theta)\, e^{-in\theta}\, d\theta$$

**It is Cauchy's formula in polar form.** On $$\lvert z\rvert  = 1$$ put $$z = e^{i\theta}$$, $$dz = ie^{i\theta}\, d\theta$$:

$$\begin{aligned} \frac{1}{2\pi i}\oint_{\lvert z\rvert = 1} \frac{f(z)}{z^{n+1}}\, dz &= \frac{1}{2\pi i}\int_0^{2\pi} \frac{g(\theta)}{e^{i(n+1)\theta}}\, ie^{i\theta}\, d\theta \\ &= \frac{1}{2\pi}\int_0^{2\pi} g(\theta)\, e^{-in\theta}\, d\theta \end{aligned}$$

The same computation for a negative index $$n = -m$$ gives $$\frac{1}{2\pi i}\oint f(z)\, z^{m-1}\, dz = 0$$ by Cauchy's theorem, because $$f(z)z^{m-1}$$ is analytic in the disk. So the boundary values of a function analytic in the disk have **no negative frequencies**: all their rods turn counterclockwise.

**The figure** uses $$g(\theta) = 0.6 + 2e^{i\theta} + e^{0.9i}e^{2i\theta} + 0.5i\, e^{3i\theta}$$. Multiplying by $$e^{-in\theta}$$ means watching from a frame that turns with rod $$n$$: that rod (brown, drawn first) stops, rod $$k$$ turns at speed $$k - n$$, backwards when $$k < n$$. The brown dot is the running average of the tip, $$\frac{1}{\theta}\int_0^\theta g(\varphi)e^{-in\varphi}\, d\varphi$$. It wobbles, then lands exactly on $$c_n$$ at $$\theta = 2\pi$$ and $$4\pi$$.
