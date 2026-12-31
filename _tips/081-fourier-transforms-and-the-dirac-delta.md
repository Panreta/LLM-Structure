---
title: "Fourier transforms and the Dirac delta"
topic: "Mathematical physics"
order: 81
type: pdf
file: "assets/tips/081.pdf"
pages: 22
note: "Lecture notes defining the delta distribution and its Fourier transform 1/(2π), the delta as completeness of e^{-iωx}, then (Lectures 32-33) quasilinear PDEs and the method of characteristics for the wave equation."
source: "Course lecture notes (Lectures 31–33)"
---

*Condensed from 22 pages of lecture notes (Lectures 31 to 33 of a course on PDEs and Fourier methods). Equation numbers are omitted.*

### The Dirac delta

The delta $$\delta(x)$$ is not an ordinary function. Informally it is $$0$$ for $$x \ne 0$$, "infinite" at $$x = 0$$, and has total integral $$1$$. Properly it is a distribution, defined by what it does under an integral. For $$f$$ continuous at $$x_0$$:

$$\int_{-\infty}^{\infty} f(x)\,\delta(x - x_0)\,dx = f(x_0).$$

### Fourier transform convention

The notes use

$$F(\omega) = \frac{1}{2\pi}\int_{-\infty}^{\infty} f(x)\,e^{i\omega x}\,dx,$$

$$f(x) = \int_{-\infty}^{\infty} F(\omega)\,e^{-i\omega x}\,d\omega.$$

The inverse formula reads like an expansion of $$f$$ in the basis $$\phi_\omega(x) = e^{-i\omega x}$$, with coefficients $$F(\omega)$$. It is the continuous version of $$g(x) = \sum_n c_n \phi_n(x)$$ on a finite interval.

### Transform of the delta

From the sifting property:

$$\mathcal{F}(\delta(x)) = \frac{1}{2\pi}, \qquad \mathcal{F}(\delta(x - x_0)) = \frac{1}{2\pi}e^{i\omega x_0}.$$

A perfect spike in $$x$$ becomes a constant in $$\omega$$: fully spread out. Neither is in $$L^2(\mathbb{R})$$.

Putting $$F = 1/(2\pi)$$ into the inverse formula gives the integral representation

$$\delta(x - x_0) = \frac{1}{2\pi}\int_{-\infty}^{\infty} e^{-i\omega(x - x_0)}\,d\omega.$$

The other way round: if $$F(\omega) = \delta(\omega)$$, then $$f(x) = e^{0} = 1$$. So a spike in $$\omega$$ is a constant in $$x$$. Feeding $$f = 1$$ back into the forward formula and writing $$\omega = \omega_1 - \omega_2$$:

$$\delta(\omega_1 - \omega_2) = \frac{1}{2\pi}\int_{-\infty}^{\infty} e^{i\omega_1 x}e^{-i\omega_2 x}\,dx.$$

### Plane waves as an "orthonormal basis"

Set $$\psi_\omega(x) = \frac{1}{\sqrt{2\pi}}e^{-i\omega x}$$. The last line says

$$\langle \psi_{\omega_1}, \psi_{\omega_2}\rangle = \delta(\omega_1 - \omega_2).$$

This is the continuous analogue of $$\langle \chi_n, \chi_m\rangle = 1$$ if $$n = m$$ and $$0$$ otherwise. The "1" on the diagonal becomes an infinite spike. The $$\psi_\omega$$ are not in $$L^2(\mathbb{R})$$, yet they act as a basis. Physicists call them plane waves (used in optics and in quantum scattering).

The delta integral can also be written as a completeness relation:

$$\delta(x - x_0) = \int_{-\infty}^{\infty} \psi_\omega^*(x_0)\,\psi_\omega(x)\,d\omega.$$

Its discrete analogue, for an orthonormal basis $$\{\chi_n\}$$ on $$[a,b]$$, is

$$\delta(x - x_0) = \sum_{n=1}^{\infty} \chi_n^*(x)\,\chi_n(x_0).$$

This eigenfunction expansion of the delta is the starting point for Green's functions. (Exercise: multiply by a continuous $$f(x)$$ and integrate.)

### The 2D Fourier transform and the heat equation

With $$\vec r = (x_1, x_2)$$ and $$\vec\omega = (\omega_1, \omega_2)$$:

$$F(\vec\omega) = \frac{1}{(2\pi)^2}\int_{\mathbb{R}^2} f(\vec r)\,e^{i\vec\omega\cdot\vec r}\,d\vec r,$$

$$f(\vec r) = \int_{\mathbb{R}^2} F(\vec\omega)\,e^{-i\vec\omega\cdot\vec r}\,d\vec\omega.$$

Each variable brings its own factor $$1/(2\pi)$$.

For the heat equation $$u_t = \nabla^2 u$$ on $$\mathbb{R}^2$$ with $$u(\vec r, 0) = f(\vec r)$$, transform in space. The PDE becomes an ODE in $$t$$ for each $$\vec\omega$$, written in the notes as

$$\frac{\partial U}{\partial t} = k\omega^2 U, \qquad \omega^2 = \omega_1^2 + \omega_2^2,$$

with solution $$U = F(\vec\omega)\,e^{-k\omega^2 t}$$.

*Note:* the ODE should read $$\partial U/\partial t = -k\omega^2 U$$ (the solution given has the minus sign). Also the heat equation is written without the constant $$k$$, which then appears from here on.

The Gaussian factor splits as $$e^{-k\omega_1^2 t}e^{-k\omega_2^2 t}$$. Each factor inverts to a 1D Gaussian $$\sqrt{\pi/(kt)}\,e^{-x_i^2/(4kt)}$$. By the convolution theorem:

$$\begin{aligned}
u(\vec r, t) &= \int_{\mathbb{R}^2} f(\vec s)\,h_t(\vec r - \vec s)\,d\vec s, \\
h_t(x_1, x_2) &= \frac{1}{4\pi kt}\,e^{-(x_1^2 + x_2^2)/(4kt)}.
\end{aligned}$$

$$h_t$$ is the 2D heat kernel, a normalized Gaussian; it is the product of two 1D heat kernels.

*Note:* in the notes the exponent of the convolution integral is written with $$(x_2 - s_2)$$ instead of $$(x_2 - s_2)^2$$.

If the initial heat is a point source, $$f = \delta(x_1 - a_1, x_2 - a_2)$$, then

$$u(\vec r, t) = \frac{1}{4\pi kt}\,e^{-[(x_1 - a_1)^2 + (x_2 - a_2)^2]/(4kt)}, \quad t > 0:$$

a Gaussian centred at $$(a_1, a_2)$$ that spreads with time.

### Quasilinear PDEs

A quasilinear first-order PDE has the form

$$u_t + c(u, x, t)\,u_x = Q(u, x, t).$$

Derivatives never multiply each other, but $$c$$ and $$Q$$ may depend on $$u$$. Such equations reduce to ODEs along special curves. They arise in gas dynamics and traffic flow.

### Motivation: factoring the wave equation

The wave equation $$u_{tt} - c^2 u_{xx} = 0$$ factors like a difference of squares:

$$\Big(\partial_t + c\,\partial_x\Big)\Big(\partial_t - c\,\partial_x\Big)u = 0.$$

The factors commute. Set

$$w = u_t - c\,u_x, \qquad v = u_t + c\,u_x.$$

Then

$$w_t + c\,w_x = 0, \qquad v_t - c\,v_x = 0.$$

### The method of characteristics

Follow an observer moving on a path $$x = x(t)$$. By the chain rule the observer sees

$$\frac{d}{dt}w(x(t), t) = w_t + w_x\,\frac{dx}{dt}.$$

This is the total (material) derivative. Compare with $$w_t + c\,w_x = 0$$: if the observer moves with $$dx/dt = c$$, then $$dw/dt = 0$$. So $$w$$ is constant along the lines

$$x = x_0 + ct.$$

These are the characteristic curves. With initial data $$w(x, 0) = P(x)$$, the value at $$(x, t)$$ is the value carried from $$x_0 = x - ct$$:

$$w(x, t) = P(x - ct).$$

The graph of $$P$$ simply moves right with speed $$c$$. Check: $$w_t + c\,w_x = (-c + c)P'(x - ct) = 0$$.

<figure class="tip-fig">
<svg viewBox="0 0 480 270" role="img" aria-label="Parallel characteristic lines x equals x0 plus c t in the x t plane">
<line x1="40" y1="230" x2="460" y2="230" stroke="currentColor" stroke-width="1.5"/>
<line x1="40" y1="240" x2="40" y2="20" stroke="currentColor" stroke-width="1.5"/>
<text x="462" y="250" font-size="15" fill="currentColor">x</text>
<text x="26" y="24" font-size="15" fill="currentColor">t</text>
<line x1="60" y1="230" x2="160" y2="30" stroke="currentColor" stroke-width="1" opacity="0.5"/>
<line x1="120" y1="230" x2="220" y2="30" stroke="currentColor" stroke-width="1" opacity="0.5"/>
<line x1="180" y1="230" x2="280" y2="30" class="acc" stroke="currentColor" stroke-width="2.5"/>
<line x1="240" y1="230" x2="340" y2="30" stroke="currentColor" stroke-width="1" opacity="0.5"/>
<line x1="300" y1="230" x2="400" y2="30" stroke="currentColor" stroke-width="1" opacity="0.5"/>
<line x1="360" y1="230" x2="460" y2="30" stroke="currentColor" stroke-width="1" opacity="0.5"/>
<circle cx="180" cy="230" r="4" fill="currentColor"/>
<circle cx="255" cy="80" r="4" fill="currentColor"/>
<text x="172" y="252" font-size="15" fill="currentColor">x₀</text>
<text x="264" y="84" font-size="15" fill="currentColor">(x, t)</text>
<text x="286" y="44" font-size="14" class="acc" fill="currentColor">x = x₀ + ct</text>
<text x="230" y="264" font-size="14" fill="currentColor">w(x, 0) = P(x)</text>
</svg>
<figcaption>Characteristics of w_t + c w_x = 0: along each line w keeps its starting value, so w(x, t) = P(x₀) = P(x − ct).</figcaption>
</figure>

The second family, for $$v_t - c\,v_x = 0$$, has $$dx/dt = -c$$, so $$x = x_0 - ct$$ and $$v(x, t) = Q(x + ct)$$: the initial graph moves left.

### Example 1

$$w_t - 3w_x = 0, \qquad w(x, 0) = \cos x.$$

Characteristics: $$dx/dt = -3$$, so $$x = x_0 - 3t$$ and $$x_0 = x + 3t$$. Then $$w$$ is constant on them:

$$w(x, t) = \cos(x + 3t).$$

Check: $$w_t - 3w_x = -3\sin(x + 3t) + 3\sin(x + 3t) = 0$$.

### Example 2: a nonzero right side

$$w_t + 3t\,w_x = t\,w, \qquad w(x, 0) = f(x).$$

Along curves with $$dx/dt = 3t$$ the observer sees $$dw/dt = t\,w$$. Now $$w$$ is not constant on a characteristic.

- Characteristics: $$x = x_0 + \tfrac{3}{2}t^2$$, parabolas in the $$xt$$-plane.
- Along each one: $$dw/w = t\,dt$$, so $$w = A\,e^{t^2/2}$$.
- At $$t = 0$$: $$A = f(x_0)$$.
- Solve for $$x_0 = x - \tfrac{3}{2}t^2$$.

$$w(x, t) = f\Big(x - \tfrac{3}{2}t^2\Big)\,e^{t^2/2}.$$

Checking: $$w_t + 3t\,w_x = t\,f(\cdot)\,e^{t^2/2} = t\,w$$.

*Note:* in the check the notes write $$3t\,\partial w/\partial t$$ for the second term; it should be $$3t\,\partial w/\partial x$$.

So the initial graph is carried along the characteristics, and also scaled by $$e^{t^2/2}$$ because the right side is not zero. With a zero right side the answer would be just $$f(x - \tfrac{3}{2}t^2)$$.

### Back to the wave equation: d'Alembert's solution

From the two families, $$w = P(x - ct)$$ and $$v = Q(x + ct)$$. Since $$u_t = \tfrac12(w + v)$$ and $$u_x = \tfrac{1}{2c}(v - w)$$, the solution has the form

$$u(x, t) = F(x - ct) + G(x + ct):$$

a right-moving shape plus a left-moving shape, both with speed $$c$$ (d'Alembert, 1747). The notes state $$F'(s) = \tfrac{1}{2c}P(s)$$ and $$G'(s) = \tfrac{1}{2c}Q(s)$$.

*Note:* matching $$u_t = -cF'(x - ct) + cG'(x + ct)$$ with $$\tfrac12(P + Q)$$ gives $$F' = -\tfrac{1}{2c}P$$, so the sign on $$F'$$ should be negative. The notes add that the exact relation is not important.

Now impose $$u(x, 0) = f(x)$$ and $$u_t(x, 0) = g(x)$$:

$$\begin{aligned}
F(x) + G(x) &= f(x), \\
-F'(x) + G'(x) &= g(x)/c.
\end{aligned}$$

Integrate the second line from $$0$$ to $$x$$:

$$-F(x) + G(x) = \frac{1}{c}\int_0^x g(s)\,ds + F(0) - G(0).$$

Add and subtract the two equations to get

$$\begin{aligned}
G(x) &= \tfrac12 f(x) + \tfrac{1}{2c}\textstyle\int_0^x g + \tfrac12\big(G(0) - F(0)\big), \\
F(x) &= \tfrac12 f(x) - \tfrac{1}{2c}\textstyle\int_0^x g - \tfrac12\big(G(0) - F(0)\big).
\end{aligned}$$

The constants cancel in $$F(x - ct) + G(x + ct)$$:

$$\begin{aligned}
u(x, t) = {} & \tfrac12\big[f(x - ct) + f(x + ct)\big] \\
& + \frac{1}{2c}\int_{x - ct}^{x + ct} g(s)\,ds.
\end{aligned}$$

The initial displacement splits in half, one half moving each way. The value at $$(x, t)$$ depends only on $$f$$ at $$x \pm ct$$ and on $$g$$ over $$[x - ct, x + ct]$$. That interval is the domain of dependence of $$(x, t)$$.

<figure class="tip-fig">
<svg viewBox="0 0 480 270" role="img" aria-label="Domain of dependence triangle under the point x t">
<polygon points="240,60 120,220 360,220" class="soft" fill="currentColor" opacity="0.18" stroke="none"/>
<line x1="30" y1="220" x2="460" y2="220" stroke="currentColor" stroke-width="1.5"/>
<line x1="50" y1="230" x2="50" y2="20" stroke="currentColor" stroke-width="1.5"/>
<text x="462" y="240" font-size="15" fill="currentColor">x</text>
<text x="36" y="24" font-size="15" fill="currentColor">t</text>
<line x1="240" y1="60" x2="120" y2="220" class="acc" stroke="currentColor" stroke-width="2"/>
<line x1="240" y1="60" x2="360" y2="220" class="acc" stroke="currentColor" stroke-width="2"/>
<line x1="120" y1="220" x2="360" y2="220" class="warm" stroke="currentColor" stroke-width="4"/>
<circle cx="240" cy="60" r="4" fill="currentColor"/>
<circle cx="120" cy="220" r="4" fill="currentColor"/>
<circle cx="360" cy="220" r="4" fill="currentColor"/>
<text x="252" y="56" font-size="15" fill="currentColor">(x, t)</text>
<text x="88" y="244" font-size="14" fill="currentColor">x − ct</text>
<text x="334" y="244" font-size="14" fill="currentColor">x + ct</text>
<text x="70" y="206" font-size="14" fill="currentColor">f(x − ct)</text>
<text x="362" y="206" font-size="14" fill="currentColor">f(x + ct)</text>
<text x="190" y="264" font-size="14" class="warm" fill="currentColor">g(s), x − ct ≤ s ≤ x + ct</text>
</svg>
<figcaption>Domain of dependence: u(x, t) is set by f at x ± ct and by g on the interval between them.</figcaption>
</figure>

### Appendix: why not separation of variables?

Try $$w = u(x)v(t)$$ in $$w_t = 3w_x$$ (Example 1). Then

$$\frac{v'(t)}{v(t)} = 3\,\frac{u'(x)}{u(x)} = \mu,$$

so $$v(t) = v(0)e^{\mu t}$$ and the $$x$$-factor is an exponential $$e^{\mu x/3}$$.

*Note:* the notes write the $$x$$-factor as "$$x(t) = x(0)e^{\mu t/3}$$"; it should be $$u(x) = u(0)e^{\mu x/3}$$.

With no boundary conditions there is nothing to pick out particular values of $$\mu$$ (the same issue arises for heat and wave equations on all of $$\mathbb{R}$$). It is also unclear how to fit the initial condition. So separation of variables does not work for these problems as posed; characteristics do.
