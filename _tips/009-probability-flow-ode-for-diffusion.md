---
title: "Probability flow ODE for diffusion"
topic: "Dynamics and optimization"
order: 9
type: pdf
file: "assets/tips/009.pdf"
pages: 4
note: "Su Jianlin uses the Dirac delta and the Fokker-Planck equation to show that the forward diffusion SDE dx = f_t(x)dt + g_t dw has a deterministic probability-flow ODE with the same marginals p_t(x)."
source: "Su Jianlin, kexue.fm/archives/9228 (Scientific Spaces)"
---

*Condensed from Su Jianlin, "Notes on generative diffusion models (6): the general framework, ODE part", Scientific Spaces, 2022-08-08, kexue.fm/archives/9228.*

Part 5 covered the SDE side of Song Yang et al., *Score-Based Generative Modeling through Stochastic Differential Equations*. This part covers the **probability flow ODE**. Its derivation needs the Fokker–Planck equation, so that comes first.

### Recap

Forward process ("tearing the building down"):

$$dx=f_t(x)\,dt+g_t\,dw.\qquad(1)$$

Reverse process ("building it up"):

$$dx=\left[f_t(x)-g_t^2\nabla_x\log p_t(x)\right]dt+g_t\,dw.\qquad(2)$$

Score matching: train $$s_\theta(x,t)$$ to estimate $$\nabla_x\log p_t(x)$$ with the loss

$$
\begin{aligned}
\mathbb E_{x_0,\,x_t\sim p(x_t\mid x_0)\tilde p(x_0)}\Big[\big\lVert &s_\theta(x_t,t)\\
&-\nabla_{x_t}\log p(x_t\mid x_0)\big\rVert^2\Big].
\end{aligned}\qquad(3)
$$

This framework generalizes DDPM. DDIM was a "higher view" of DDPM; the probability flow ODE is the matching higher view of the SDE framework.

### The Dirac delta

DDIM noticed that DDPM's training target depends only on $$p(x_t\mid x_0)$$, not on $$p(x_t\mid x_{t-1})$$. Similarly, here we ask: for a fixed marginal $$p(x_t)$$, which different $$p(x_{t+\Delta t}\mid x_t)$$ (that is, which forward SDEs) produce it?

The discrete form of (1):

$$\begin{aligned}
x_{t+\Delta t}&=x_t+f_t(x_t)\Delta t+g_t\sqrt{\Delta t}\,\varepsilon,\\
\varepsilon&\sim\mathcal N(0,I).
\end{aligned}\qquad(4)$$

This relates random variables; we want a relation between distributions. The Dirac delta turns a distribution into an expectation:

$$p(x)=\int\delta(x-y)\,p(y)\,dy=\mathbb E_y[\delta(x-y)].\qquad(5)$$

(Strictly it is a generalized function, but treating it as an ordinary function usually gives correct results.) For any $$f(x)$$,

$$p(x)f(x)=\int\delta(x-y)\,p(y)f(y)\,dy=\mathbb E_y[\delta(x-y)f(y)].\qquad(6)$$

Taking the gradient,

$$
\begin{aligned}
\nabla_x[p(x)f(x)]&=\mathbb E_y\left[\nabla_x\delta(x-y)\,f(y)\right]\\
&=\mathbb E_y\left[f(y)\,\nabla_x\delta(x-y)\right].
\end{aligned}\qquad(7)
$$

So a derivative of the delta can be moved onto the function it multiplies.

### The Fokker–Planck equation

From (4), Taylor-expand $$\delta$$ like an ordinary function, keeping terms up to $$O(\Delta t)$$:

$$
\begin{aligned}
&\delta(x-x_{t+\Delta t})\\
&=\delta\big(x-x_t-f_t(x_t)\Delta t-g_t\sqrt{\Delta t}\,\varepsilon\big)\\
&\approx\delta(x-x_t)\\
&\quad-\big(f_t(x_t)\Delta t+g_t\sqrt{\Delta t}\,\varepsilon\big)\cdot\nabla_x\delta(x-x_t)\\
&\quad+\tfrac12\big(g_t\sqrt{\Delta t}\,\varepsilon\cdot\nabla_x\big)^2\delta(x-x_t).
\end{aligned}\qquad(8)
$$

Take expectations ($$\varepsilon$$ has mean 0 and identity covariance):

$$
\begin{aligned}
p_{t+\Delta t}(x)&=\mathbb E_{x_{t+\Delta t}}\left[\delta(x-x_{t+\Delta t})\right]\\
&\approx\mathbb E_{x_t}\Big[\delta(x-x_t)-f_t(x_t)\Delta t\cdot\nabla_x\delta(x-x_t)\\
&\qquad+\tfrac12 g_t^2\Delta t\,\nabla_x\cdot\nabla_x\delta(x-x_t)\Big]\\
&=p_t(x)-\nabla_x\cdot\left[f_t(x)\Delta t\,p_t(x)\right]\\
&\qquad+\tfrac12 g_t^2\Delta t\,\nabla_x\cdot\nabla_x p_t(x).
\end{aligned}\qquad(9)
$$

Divide by $$\Delta t$$ and let $$\Delta t\to 0$$:

$$
\begin{aligned}
\frac{\partial}{\partial t}p_t(x)=&-\nabla_x\cdot\left[f_t(x)p_t(x)\right]\\
&+\frac12 g_t^2\nabla_x\cdot\nabla_x p_t(x).
\end{aligned}\qquad(10)
$$

This is the **Fokker–Planck equation** of (1), a PDE for the marginal distribution.

### An equivalent rewrite

We do not need to solve the PDE, only rewrite it. For any $$\sigma_t$$ with $$\sigma_t^2\le g_t^2$$, (10) is equivalent to

$$
\begin{aligned}
\frac{\partial}{\partial t}p_t(x)&=-\nabla_x\cdot\Big[f_t(x)p_t(x)\\
&\qquad-\tfrac12(g_t^2-\sigma_t^2)\nabla_x p_t(x)\Big]\\
&\quad+\tfrac12\sigma_t^2\nabla_x\cdot\nabla_x p_t(x)\\
&=-\nabla_x\cdot\Big[\Big(f_t(x)\\
&\qquad-\tfrac12(g_t^2-\sigma_t^2)\nabla_x\log p_t(x)\Big)p_t(x)\Big]\\
&\quad+\tfrac12\sigma_t^2\nabla_x\cdot\nabla_x p_t(x).
\end{aligned}\qquad(11)
$$

Formally this is (10) with $$f_t(x)$$ replaced by $$f_t(x)-\frac12(g_t^2-\sigma_t^2)\nabla_x\log p_t(x)$$ and $$g_t$$ by $$\sigma_t$$. Since (10) belongs to (1), (11) belongs to

$$
\begin{aligned}
dx=&\Big(f_t(x)-\tfrac12(g_t^2-\sigma_t^2)\nabla_x\log p_t(x)\Big)dt\\
&+\sigma_t\,dw.
\end{aligned}\qquad(12)
$$

(10) and (11) are the same equation, so **the SDEs (1) and (12) have exactly the same marginals $$p_t(x)$$.** There are forward processes with different variances that give the same marginals. This is an upgraded DDIM; below, when $$f_t(x)$$ is linear in $$x$$, it is exactly DDIM.

By the result of part 5, the reverse SDE of (12) is

$$
\begin{aligned}
dx=&\Big(f_t(x)-\tfrac12(g_t^2+\sigma_t^2)\nabla_x\log p_t(x)\Big)dt\\
&+\sigma_t\,dw.
\end{aligned}\qquad(13)
$$

### Neural ODE

(12) lets us change the variance of the sampling process. Take the extreme case $$\sigma_t=0$$: the SDE becomes an ODE,

$$dx=\Big(f_t(x)-\tfrac12 g_t^2\nabla_x\log p_t(x)\Big)dt.\qquad(14)$$

This is the **probability flow ODE**. In practice $$\nabla_x\log p_t(x)$$ is replaced by the network $$s_\theta(x,t)$$, so it is a "neural ODE".

Why care about zero variance? Then the map from $$x_0$$ to $$x_T$$ has no noise and is deterministic. Solving the ODE backward gives the inverse map from $$x_T$$ to $$x_0$$, also deterministic (with $$\sigma_t=0$$ in (13), the forward and reverse equations are the same). This matches **flow models** (an invertible map from noise to samples). So diffusion results connect to flow results: exact likelihoods, latent representations, and, thanks to invertibility, image editing in latent space.

Also, since $$x_T\to x_0$$ is an ODE, high-order ODE solvers can speed it up. SDEs have speed-up methods too, but ODE acceleration is much easier and better studied. Overall, ODEs are simpler than SDEs both in theory and in practice.

### Back to DDIM

At the end of part 4, the continuous DDIM was the ODE

$$
\frac{d}{ds}\left(\frac{x(s)}{\bar\alpha(s)}\right)=\epsilon_\theta\big(x(s),t(s)\big)\,\frac{d}{ds}\left(\frac{\bar\beta(s)}{\bar\alpha(s)}\right).\qquad(15)
$$

This is the special case of (14) with linear $$f_t(x)=f_t\,x$$. From the end of part 5:

$$
\begin{cases}
f_t=\dfrac{1}{\bar\alpha_t}\dfrac{d\bar\alpha_t}{dt}\\[2ex]
g^2(t)=2\bar\alpha_t\bar\beta_t\dfrac{d}{dt}\left(\dfrac{\bar\beta_t}{\bar\alpha_t}\right)\\[2ex]
s_\theta(x,t)=-\dfrac{\epsilon_\theta(x,t)}{\bar\beta_t}
\end{cases}\qquad(16)
$$

Plug these into (14), with $$\nabla_x\log p_t(x)$$ replaced by $$s_\theta(x,t)$$:

$$
\frac{1}{\bar\alpha_t}\frac{dx}{dt}-\frac{x}{\bar\alpha_t^2}\frac{d\bar\alpha_t}{dt}=\epsilon_\theta(x_t,t)\,\frac{d}{dt}\left(\frac{\bar\beta_t}{\bar\alpha_t}\right).\qquad(17)
$$

The left side is $$\frac{d}{dt}\left(\frac{x}{\bar\alpha_t}\right)$$, so this is exactly (15).

### Summary

Building on the SDE part, the Fokker–Planck equation gives a more general family of forward equations, which yields the probability flow ODE; DDIM is a special case of it.
