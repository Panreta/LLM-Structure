---
title: "Euler-Lagrange equation from first variation"
topic: "Analysis tricks"
order: 32
type: notes
note: "Perturbs x by alpha eta with eta(0)=eta(T)=0, expands J and integrates by parts to get the functional gradient delta J = dL/dx - d/dt(dL/d x-dot), then applies it to Newton's law."
---

Set $$J(x)\coloneqq\int_{0}^{T}L(t,x,\dot{x})\,dt.$$ Since $$x+\alpha\eta=x$$ when $$t=0,T$$, we get $$\eta(0)=\eta(T)=0$$.

$$
\begin{aligned}
J(x+\alpha\eta)&=\int_{0}^{T}L(t,x+\alpha\eta,\dot{x}+\alpha\dot{\eta})\,dt\\
&=\int_{0}^{T}L(t,x,\dot{x})\,dt+\left(\int_{0}^{T}\frac{\partial L}{\partial x}\eta+\frac{\partial L}{\partial \dot{x}}\dot{\eta}\right)\alpha\,dt+o(\alpha^{2})
\end{aligned}
$$

Integration by parts:

$$
\begin{aligned}
J(x+\alpha\eta)&=\int_{0}^{T}L(t,x,\dot{x})\,dt+\int_{0}^{T}\left(\frac{\partial L}{\partial x}\eta-\frac{d}{dt}\frac{\partial L}{\partial \dot{x}}\,\eta\right)\alpha\,dt\\
&\quad+\left.\frac{\partial L}{\partial \dot{x}}\eta\alpha\right\rvert_{0}^{T}+o(\alpha^{2})
\end{aligned}
$$

Since $$\eta(0)=\eta(T)=0$$:

$$
\begin{aligned}
J(x+\alpha\eta)&=J(x)+\int_{0}^{T}\left(\frac{\partial L}{\partial x}-\frac{d}{dt}\frac{\partial L}{\partial \dot{x}}\right)\eta\alpha\,dt\\
&\quad+o(\alpha^{2}).
\end{aligned}
$$

So

$$
\begin{aligned}
DJ(x)[\alpha\eta]&=\int_{0}^{T}\left(\frac{\partial L}{\partial x}-\frac{d}{dt}\frac{\partial L}{\partial \dot{x}}\right)\eta\alpha\,dt\\
&\overset{\text{rep}}{=}\left\langle \frac{\partial L}{\partial x}-\frac{d}{dt}\frac{\partial L}{\partial \dot{x}},\,\alpha\eta\right\rangle .
\end{aligned}
$$

We can choose $$\eta<0$$ when $$\frac{\partial L}{\partial x}-\frac{d}{dt}\frac{\partial L}{\partial \dot{x}}<0$$, so the positive property for inner product is still maintained.

And for bilinear and symmetric properties are trivial.

Therefore,

$$\boxed{\delta J=\frac{\partial L}{\partial x}-\frac{d}{dt}\frac{\partial L}{\partial \dot{x}}.}$$

$$F=m\ddot{x}=-\frac{\partial U}{\partial x},\qquad K=\frac{1}{2}m\dot{x}^{2},\qquad L=U-K,$$

$$
\begin{aligned}
&\frac{\partial L}{\partial x}=\frac{\partial U}{\partial x},\qquad \frac{d}{dt}\left(\frac{\partial L}{\partial \dot{x}}\right)=\frac{d\,m\dot{x}}{dt}=m\ddot{x}\\
&\Rightarrow\ \frac{\partial L}{\partial x}=\frac{d}{dt}\left(\frac{\partial L}{\partial \dot{x}}\right).
\end{aligned}
$$
