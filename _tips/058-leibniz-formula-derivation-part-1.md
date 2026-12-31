---
title: "Leibniz formula, derivation part 1"
topic: "Analysis tricks"
order: 58
type: image
file: "assets/tips/058.png"
note: "Book page starting the derivation of Leibniz's rule for differentiating I(alpha) = integral from a(alpha) to b(alpha) of f(x, alpha) dx by splitting I(alpha+d alpha) - I(alpha) into three integrals."
source: "Paul J. Nahin, Inside Interesting Integrals, Sec. 3.1"
---

Source: a book section titled "3.1 Leibniz's Formula" (Feynman's trick of differentiating under the integral sign). Condensed below.

### Setup

Take an integral whose limits and integrand depend on a parameter $$\alpha$$:

$$
I(\alpha) = \int_{a(\alpha)}^{b(\alpha)} f(x,\alpha)\,dx .
$$

Here $$\alpha$$ is the parameter; $$x$$ is the dummy variable of integration. We want $$dI/d\alpha$$, straight from the definition of the derivative:

$$
\frac{dI}{d\alpha} = \lim_{\Delta\alpha\to 0} \frac{I(\alpha+\Delta\alpha) - I(\alpha)}{\Delta\alpha} .
$$

### Splitting the difference

A change $$\Delta\alpha$$ also moves the limits by $$\Delta a$$ and $$\Delta b$$. So

$$
\begin{aligned}
&I(\alpha+\Delta\alpha) - I(\alpha) \\
&= \int_{a+\Delta a}^{b+\Delta b} f(x,\alpha+\Delta\alpha)\,dx - \int_a^b f(x,\alpha)\,dx \\
&= \left(\int_{a+\Delta a}^{a} + \int_a^b + \int_b^{b+\Delta b}\right) f(x,\alpha+\Delta\alpha)\,dx \\
&\qquad - \int_a^b f(x,\alpha)\,dx \\
&= \int_a^b \{f(x,\alpha+\Delta\alpha) - f(x,\alpha)\}\,dx \\
&\qquad + \int_b^{b+\Delta b} f(x,\alpha+\Delta\alpha)\,dx \\
&\qquad - \int_a^{a+\Delta a} f(x,\alpha+\Delta\alpha)\,dx .
\end{aligned}
$$

The derivation continues in the next tip.
