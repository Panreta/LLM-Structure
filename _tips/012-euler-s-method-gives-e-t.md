---
title: "Euler's method gives e^t"
topic: "Differential equations"
order: 12
type: notes
note: "Applying the forward Euler method with step h to dy/dt = y gives y_n = (1+h)^n y_0 = (1+h)^{t/h} y_0, which tends to y_0 e^t as h → 0."
---

# Numerical ODE: Euler's method for $$y' = y$$

$$\begin{cases} \dfrac{dy}{dt} = y, \\ y_0 \text{ is fixed} \end{cases}
\;\Rightarrow\; \frac{y_n - y_{n-1}}{h} = y_{n-1}, \quad h = \frac{1}{T}.$$

$$\begin{aligned}
\Rightarrow\; y_n &= (1+h)^{n} y_0 = (1+h)^{t/h} y_0 \\
&\xrightarrow{\,h\to 0\,} y_0\, e^{t}.
\end{aligned}$$
