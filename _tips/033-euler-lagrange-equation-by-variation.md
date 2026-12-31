---
title: "Euler-Lagrange equation by variation"
topic: "Analysis tricks"
order: 33
type: notes
note: "Differentiates G(y + t eps) in t, integrates by parts with eps vanishing at both ends, and gets the Euler-Lagrange equation dF/dy - d/dx(dF/d y-dot) = 0."
---

**Question.** Want to find a function $$y\in\mathcal{C}^{1}(\mathbb{R})$$ passing through $$(0,y_{0})$$, $$(x_{t},y_{t})$$ s.t.

$$G(y)\coloneqq\int_{0}^{x_{t}}F(x,y,\dot{y})\,dx$$

gets an extremal point.

Set $$\varepsilon(x)\in\mathcal{C}^{1}$$ and $$\varepsilon(0)=\varepsilon(x_{t})=0$$. For $$t\in\mathbb{R}$$:

$$
\begin{aligned}
\frac{dG(y+t\varepsilon)}{dt}&=\int_{0}^{x_{t}}\frac{\partial F(x,y+t\varepsilon,\dot{y}+t\dot{\varepsilon})}{\partial t}\,dx\\
&=\int_{0}^{x_{t}}\frac{\partial F}{\partial y}\varepsilon(x)+\frac{\partial F}{\partial \dot{y}}\dot{\varepsilon}(x)\,dx\\
&=\int_{0}^{x_{t}}\frac{\partial F}{\partial y}\varepsilon(x)-\frac{d}{dx}\frac{\partial F}{\partial \dot{y}}\,\varepsilon(x)\,dx,\quad\text{for }\forall\varepsilon.
\end{aligned}
$$

The result turns out:

$$\frac{\partial F}{\partial y}\varepsilon(x)-\frac{d}{dx}\frac{\partial F}{\partial \dot{y}}=0$$

**Remark.** Interchanging integral and derivative needs some conditions, here we just do it like physicist.
