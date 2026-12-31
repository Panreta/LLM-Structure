---
title: "Leibniz formula, derivation part 2"
topic: "Analysis tricks"
order: 59
type: image
file: "assets/tips/059.jpg"
note: "Book page finishing the derivation: dI/d alpha = integral_a^b df/d alpha dx + f(b, alpha) db/d alpha - f(a, alpha) da/d alpha (eq. 3.1.1)."
source: "Paul J. Nahin, Inside Interesting Integrals, Sec. 3.1"
---

Continuation of the book derivation of Leibniz's formula. Condensed below.

### The two edge pieces

As $$\Delta\alpha \to 0$$, also $$\Delta a \to 0$$ and $$\Delta b \to 0$$. On the thin intervals near $$x = b$$ and $$x = a$$, the integrand is practically constant. So

$$
\begin{aligned}
&\lim_{\Delta\alpha\to 0}\{I(\alpha+\Delta\alpha) - I(\alpha)\} \\
&= \lim_{\Delta\alpha\to 0}\int_a^b \{f(x,\alpha+\Delta\alpha) - f(x,\alpha)\}\,dx \\
&\qquad + f(b,\alpha)\,\Delta b - f(a,\alpha)\,\Delta a .
\end{aligned}
$$

### Divide by the step

$$
\begin{aligned}
\frac{dI}{d\alpha}
&= \lim_{\Delta\alpha\to 0}\frac{1}{\Delta\alpha}\int_a^b \{f(x,\alpha+\Delta\alpha) - f(x,\alpha)\}\,dx \\
&\quad + \lim_{\Delta\alpha\to 0} f(b,\alpha)\frac{\Delta b}{\Delta\alpha} \\
&\quad - \lim_{\Delta\alpha\to 0} f(a,\alpha)\frac{\Delta a}{\Delta\alpha} .
\end{aligned}
$$

Now move $$\frac{1}{\Delta\alpha}$$ inside the integral. The Riemann integral is itself a limit, so this swaps two limits. A pure mathematician would want to justify that; the book does not worry about it.

### Leibniz's formula (3.1.1)

$$
\begin{aligned}
\frac{dI}{d\alpha} = \int_a^b \frac{\partial f}{\partial \alpha}\,dx
&+ f(b,\alpha)\frac{db}{d\alpha} \\
&- f(a,\alpha)\frac{da}{d\alpha} .
\end{aligned}
$$
