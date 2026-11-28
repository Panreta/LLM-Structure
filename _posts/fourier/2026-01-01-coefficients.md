---
title: Fourier coefficients
order: 3
tex: 'c_n = \frac{1}{2\pi}\int_0^{2\pi} g(\theta)\, e^{-in\theta}\, d\theta'
---
On the unit circle ($$r = 1$$):

$$g(\theta) = f(e^{i\theta}) = \sum_{n \ge 0} c_n e^{in\theta}, \qquad c_n = a_n$$

A rod that turns a whole number of times averages to $$0$$. So multiply by $$e^{-in\theta}$$ and average over one turn: only $$c_n$$ survives.

$$c_n = \frac{1}{2\pi}\int_0^{2\pi} g(\theta)\, e^{-in\theta}\, d\theta$$

This is Cauchy's formula $$a_n = \frac{1}{2\pi i}\oint \frac{f(z)}{z^{n+1}}\, dz$$ with $$z = e^{i\theta}$$.

**The figure:** multiplying by $$e^{-in\theta}$$ stops rod $$n$$ (brown). The others keep turning, and the average of the tip (brown dot) lands on $$c_n$$ after each full turn.
