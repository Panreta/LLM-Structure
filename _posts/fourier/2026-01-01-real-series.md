---
title: Real Fourier series
order: 5
tex: '\begin{aligned} g(\theta) &= \frac{a_0}{2} + \sum_{n \ge 1} \bigl(a_n \cos n\theta + b_n \sin n\theta\bigr) \\ &= \operatorname{Re} \Bigl[c_0 + 2\sum_{n \ge 1} c_n e^{in\theta}\Bigr] \end{aligned}'
---
Most signals are real. Then the rods come in mirror pairs, and the Taylor series returns.

**Real means symmetric coefficients.** $$g$$ is real exactly when $$\overline{g} = g$$, that is $$c_{-n} = \overline{c_n}$$. Rod $$-n$$ is then the mirror image of rod $$n$$ in the real axis, turning the other way, and the pair adds to a real number:

$$\begin{aligned} c_n e^{in\theta} + \overline{c_n}\, e^{-in\theta} &= 2\operatorname{Re}\bigl(c_n e^{in\theta}\bigr) \\ &= a_n \cos n\theta + b_n \sin n\theta, \qquad c_n = \frac{a_n - ib_n}{2} \end{aligned}$$

with $$a_n = \frac{1}{\pi}\int_0^{2\pi} g\cos n\theta\, d\theta$$ and $$b_n = \frac{1}{\pi}\int_0^{2\pi} g\sin n\theta\, d\theta$$. This is the classical real Fourier series.

**Back to a Taylor series.** Collect only the non-negative rods:

$$g(\theta) = \operatorname{Re} F(e^{i\theta}), \qquad F(z) = c_0 + 2\sum_{n \ge 1} c_n z^n$$

So a real periodic signal is the **shadow** of a one-sided chain of rods, the boundary value of the real part of a function analytic in the disk. The imaginary part of $$F$$ is the harmonic conjugate (the Hilbert transform of $$g$$), and $$F(e^{i\theta})$$ is what signal processing calls the analytic signal.

**Two classic waves.** The square wave $$g = \operatorname{sign}(\sin\theta)$$ is odd, so $$a_n = 0$$ and $$b_n = \frac{4}{\pi n}$$ for odd $$n$$, $$0$$ for even $$n$$. Using the shadow on the vertical axis,

$$\begin{aligned} \operatorname{sign}(\sin\theta) &= \frac{4}{\pi}\sum_{n\ \text{odd}} \frac{\sin n\theta}{n} = \operatorname{Im}\, \frac{4}{\pi}\sum_{n\ \text{odd}} \frac{z^n}{n} \\ &= \operatorname{Im}\, \frac{2}{\pi}\log\frac{1 + z}{1 - z}, \qquad z = e^{i\theta} \end{aligned}$$

Check: $$\frac{1 + e^{i\theta}}{1 - e^{i\theta}} = i\cot\frac{\theta}{2}$$, whose argument is $$\pm\frac{\pi}{2}$$. Likewise the sawtooth $$g(\theta) = \theta$$ on $$(-\pi, \pi)$$ is $$2\sum_{n \ge 1} \frac{(-1)^{n+1}}{n}\sin n\theta = \operatorname{Im}\, 2\log(1 + z)$$, since $$\arg(1 + e^{i\theta}) = \theta/2$$. Both are Taylor series of a logarithm, evaluated on the circle where they only just converge.

**Jumps and the Gibbs phenomenon.** At a jump the partial sums converge to the midpoint (Dirichlet's theorem). Nearby they overshoot by about $$8.9\%$$ of the jump, $$\frac{1}{\pi}\int_0^\pi \frac{\sin t}{t}\, dt - \frac12 \approx 0.0895$$, and the overshoot does not shrink as $$N$$ grows; it only moves closer to the jump. The coefficients decay like $$1/n$$, the slowest decay a jump allows.

**The figure** spins the one-sided chain on the left and plots the height of its tip against $$\theta$$ on the right. The blue curve is the partial sum with $$N$$ rods, and the readout reports the overshoot.
