---
title: "Exponential map as a flow"
topic: "Analysis tricks"
order: 48
type: pdf
file: "assets/tips/048.pdf"
pages: 1
note: "Explains exp_p(v) on a manifold as the endpoint at t=1 of the flow g(t) starting at p with velocity v, compares e^x as solution of g'=xg, shows exp(t d/dx) f(x) = f(x+t) (shift operator) and exp(t d^2/dx^2) f = heat-kernel convolution."
---

### The question

Start at location $$p$$ on a manifold with velocity $$\vec v$$ (a vector in the tangent space at $$p$$). What is $$\exp_p(\vec v)$$?

The sketch: the manifold is a circle, the tangent space at the point $$1$$ is a vertical line, the tangent vector is $$i\theta$$, and its exponential is the point $$e^{i\theta}$$ on the circle.

<figure class="tip-fig">
<svg viewBox="0 0 480 220" role="img" aria-label="Unit circle with its tangent line at 1; the tangent vector iθ maps to the point e^(iθ) at arc length θ">
<circle cx="160" cy="110" r="70" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="230" y1="10" x2="230" y2="210" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 4"/>
<line class="acc" x1="230" y1="110" x2="230" y2="44" stroke-width="3"/>
<polyline class="acc" points="224,52 230,40 236,52" fill="none" stroke-width="3"/>
<polyline class="warm" points="230.0,110.0 229.9,106.5 229.7,103.0 229.2,99.5 228.6,96.1 227.8,92.7 226.9,89.3 225.8,86.0 224.5,82.7 223.0,79.6 221.4,76.4 219.7,73.4 217.8,70.5 215.7,67.6 213.5,64.9 211.2,62.3 208.8,59.8 206.2,57.4 203.5,55.2 200.7,53.1 197.8,51.1" fill="none" stroke-width="4"/>
<circle cx="230" cy="110" r="4.5" fill="currentColor"/>
<circle class="warm" cx="197.8" cy="51.1" r="5" fill="none" stroke-width="3"/>
<text x="240" y="125" font-size="15" fill="currentColor">p = 1</text>
<text class="acc" x="240" y="72" font-size="15">v = iθ</text>
<text class="warm" x="150" y="38" font-size="15">e^{iθ}</text>
<text x="240" y="24" font-size="14" fill="currentColor">tangent space</text>
<text x="70" y="200" font-size="14" fill="currentColor">manifold (circle)</text>
</svg>
<figcaption>Walk along the circle from p = 1 with velocity iθ for unit time: the arc has length θ and ends at exp(iθ).</figcaption>
</figure>

### Back to $$e^x$$

Consider $$e^x=g(1)$$, where $$g$$ satisfies

$$\begin{cases}g(0)=1\\g'(t)=x\,g(t)\end{cases}\ \Rightarrow\ g(t)=e^{tx}.$$

As a diagram (initial velocity $$x$$, velocity $$x\,g(t)$$ at the intermediate point):

$$\underset{g(0)}{1}\ \xrightarrow{\ x\ }\ \underset{g(t)}{\bullet}\ \xrightarrow{\ x\,g(t)\ }\ \underset{g(1)}{e^x}$$

Here $$g$$ describes a point moving on the manifold: $$g:[0,1]\to M$$.

### In general

$$\underset{g(0)}{p}\ \xrightarrow{\ \vec v\ }\ \underset{g(t)}{\text{intermediate point}}\ \longrightarrow\ \underset{g(1)}{\exp_p(\vec v)}$$

At the intermediate point the velocity is $$\vec v$$ moved along by parallel transport; the end point is $$\exp_p(\vec v)$$.

### Exponential of $$\frac{d}{dx}$$

$$\underset{g(0)}{f(x)}\ \xrightarrow{\ \frac{df}{dx}\ }\ \underset{g(t,x)}{\bullet}\ \xrightarrow{\ \frac{\partial g}{\partial x}\ }\ \underset{g(1,x)}{\exp\big(\tfrac{d}{dx}\big)f(x)}$$

Here $$g$$ satisfies

$$\begin{cases}g(0,x)=f(x)\\\dfrac{\partial g}{\partial t}=\dfrac{\partial g}{\partial x}\end{cases}
\ \Rightarrow\ g(x,t)=f(x+t),$$

so

$$\exp\Big(t\frac{d}{dx}\Big)f(x)=f(x+t),$$

the shift operator. More generally,

$$\exp(\vec a\cdot\nabla)f(\vec x)=f(\vec x+\vec a).$$

### Exponential of $$\frac{d^2}{dx^2}$$

Furthermore, using $$\frac{d^2f}{dx^2}$$ as the "velocity" (in phase space):

$$\underset{g(0)}{f(x)}\ \xrightarrow{\ \frac{d^2f}{dx^2}\ }\ \underset{g(t,x)}{\bullet}\ \xrightarrow{\ \frac{\partial^2 g}{\partial x^2}\ }\ \underset{g(1,x)}{\exp\big(\tfrac{d^2}{dx^2}\big)f(x)}$$

Now $$g$$ solves the heat equation:

$$\begin{cases}g(0,x)=f(x),&x\in\mathbb R\\\dfrac{\partial g}{\partial t}=\dfrac{\partial^2 g}{\partial x^2}\end{cases}$$

so

$$g(t,x)=\int_{\mathbb R}f(s)\,G(x,t;s)\,ds=\exp\Big(t\frac{d^2}{dx^2}\Big)f(x),$$

where

$$G(x,t;s)=\frac1{2\sqrt{\pi t}}\exp\Big[-\frac{(x-s)^2}{4t}\Big].$$

### So

$$\underset{g(0)}{p}\ \xrightarrow{\text{vector at the start}}\ \underset{g(t)}{\bullet}\ \xrightarrow{\text{vector at }g(t)}\ \underset{g(1)}{\exp(\text{vector field})(p)}$$

Deduce: the flow of a vector field is

$$g(t)=\exp\big[(\text{vector field})\,t\big](p).$$

If the vector field is linear, given by a matrix $$A$$, and the start point is $$p=\vec v$$, this gives

$$\exp(tA)\,\vec v,$$

which is the trajectory of $$\vec v$$.
