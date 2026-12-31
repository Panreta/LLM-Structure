---
title: "Derivative of the trace of g(X)"
topic: "Analysis tricks"
order: 42
type: notes
note: "Uses the directional derivative (Tr g(X + t dX) - Tr g(X))/t = <grad g(X), dX> to read off d Tr(g(X))/dX = grad g(X)."
---

$$g\in\mathcal{C}^{1}(\mathbb{R}^{n\times m}\rightarrow\mathbb{R}).$$

Want $$\frac{\partial\,\mathrm{Tr}(g(X))}{\partial X}$$. Consider

$$
\begin{aligned}
&\frac{\mathrm{Tr}(g(X+t\Delta X))-\mathrm{Tr}(g(X))}{t}=\frac{\mathrm{Tr}\left(\left\langle \nabla g(X),t\Delta X\right\rangle\right)}{t}\\
&=\mathrm{Tr}\left(\left\langle \nabla g(X),\Delta X\right\rangle\right)=\left\langle \nabla g(X),\Delta X\right\rangle .
\end{aligned}
$$

So we may notice $$\frac{\partial\,\mathrm{Tr}(g(X))}{\partial X}=\nabla g(X)$$.
