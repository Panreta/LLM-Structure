---
title: "Deriving the 2D heat equation"
topic: "Differential equations"
order: 10
type: pdf
file: "assets/tips/010.pdf"
pages: 1
note: "Derives the heat equation by balancing the heat in a small h×h square, σh²∂u/∂t, against Newton-cooling flux kh(u_x(x0+h/2) - u_x(x0-h/2) + u_y(y0+h/2) - u_y(y0-h/2)), and letting h→0 to get (σ/k)∂u/∂t = Δu."
---

Let $$u(x,y,t)$$ be the temperature at the point $$(x,y)$$ at time $$t$$.

Take a small square $$S$$ of side $$h$$ centred at $$(x_0,y_0)$$.

<figure class="tip-fig">
<svg viewBox="0 0 480 300" role="img" aria-label="Small square of side h centred at (x0, y0) with heat flowing through its four sides">
<rect x="140" y="50" width="200" height="200" class="soft" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="2"/>
<circle cx="240" cy="150" r="4" fill="currentColor"/>
<text x="250" y="145" font-size="15" fill="currentColor">(x₀, y₀)</text>
<line x1="240" y1="150" x2="340" y2="150" stroke="currentColor" stroke-dasharray="4 4"/>
<text x="278" y="170" font-size="14" fill="currentColor">h/2</text>
<line x1="140" y1="272" x2="340" y2="272" stroke="currentColor"/>
<line x1="140" y1="266" x2="140" y2="278" stroke="currentColor"/>
<line x1="340" y1="266" x2="340" y2="278" stroke="currentColor"/>
<text x="250" y="294" font-size="14" fill="currentColor">h</text>
<g class="acc" stroke="currentColor" stroke-width="2" fill="none">
<line x1="385" y1="150" x2="350" y2="150"/><polyline points="358,144 350,150 358,156"/>
<line x1="95" y1="150" x2="130" y2="150"/><polyline points="122,144 130,150 122,156"/>
<line x1="240" y1="8" x2="240" y2="42"/><polyline points="234,34 240,42 246,34"/>
</g>
<text x="350" y="132" font-size="14" fill="currentColor">x₀ + h/2</text>
<text x="40" y="132" font-size="14" fill="currentColor">x₀ − h/2</text>
<text x="252" y="26" font-size="14" fill="currentColor">y₀ + h/2</text>
</svg>
<figcaption>Heat enters or leaves the small square through its sides.</figcaption>
</figure>

### Heat in the square

The amount of heat energy at time $$t$$ is

$$H(t) = \sigma \int_S u(x,y,t)\,dx \qquad (\sigma > 0).$$

The heat flow is

$$\frac{\partial H}{\partial t} = \sigma \int_S \frac{\partial u}{\partial t}\,dx \approx \sigma h^2 \frac{\partial u}{\partial t}$$

when $$h$$ is small enough.

### Flux through the sides

By Newton's cooling law:

$$\frac{dT}{dt} = -I\,\big[u(x_0+\tfrac{h}{2},y) - u(x_0,y)\big].$$

Take the continuous version (change it a little). Through the side $$x = x_0 + \frac{h}{2}$$ the flux density is

$$-k\,\frac{\partial u}{\partial x}(x_0+\tfrac{h}{2},t),$$

and the whole side, of length $$h$$, gives

$$-kh\,\frac{\partial u}{\partial x}(x_0+\tfrac{h}{2},t).$$

Adding the four sides:

$$\begin{aligned}
\frac{\partial H}{\partial t} = kh\big[\,&u_x(x_0+\tfrac{h}{2}) - u_x(x_0-\tfrac{h}{2}) \\
&+ u_y(y_0+\tfrac{h}{2}) - u_y(y_0-\tfrac{h}{2})\big].
\end{aligned}$$

The $$+$$ and $$-$$ signs are for opposite directions. The details are hard to get, but the form is easy to use in what follows.

### Letting h go to 0

Since

$$\frac{u_x(x_0+\frac{h}{2}) - u_x(x_0-\frac{h}{2})}{h} \xrightarrow{h\to 0} u_{xx},$$

and the same holds for $$y$$, comparing with $$\sigma h^2\,\partial u/\partial t$$ gives

$$\frac{\sigma}{k}\,\frac{\partial u}{\partial t} = \Delta u.$$
