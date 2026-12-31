---
title: "Why gradient descent: loss rate view"
topic: "Dynamics and optimization"
order: 5
type: pdf
file: "assets/tips/005.pdf"
pages: 6
note: "Su Jianlin derives gradient descent from making dL/dt = ⟨∇L, θ'⟩ as negative as possible, then shows other directions such as θ' = -sign(∇L) = -∇L/√(∇L⊗∇L) also lower the loss and recover RMSprop."
source: "Su Jianlin, spaces.ac.cn/archives/6261 (Scientific Spaces)"
---

*Condensed from Su Jianlin, "Optimization algorithms from a dynamics view (3): a more unified view", Scientific Spaces, 2019-01-08, spaces.ac.cn/archives/6261.*

Recap: part 1 showed SGD is the Euler method for an ODE. Part 2 used the error of that numerical method to explain why the learning rate can be set from the gradient (RMSprop, Adam). This part gives one view of both, and asks a more basic question: **why gradient descent at all?** (Momentum is not covered here.)

### Restating the problem

1. We have a scalar function $$L(\theta)\ge 0$$; $$\theta$$ can be a vector.
2. There is at least one point $$\theta^*$$ with $$L(\theta^*)=0$$, so the minimum of $$L$$ is 0.
3. Given $$L$$, we want $$\theta$$ with $$L(\theta)=0$$, or at least with $$L(\theta)$$ as small as possible.

Point 2 is only an assumption. In general we do not know the minimum value in advance. In deep learning it roughly holds: losses are non-negative, and networks fit well enough to push the loss close to 0.

### The rate of change of the loss

Let $$\theta$$ move along a path $$\theta(t)$$; $$t$$ is not real time, just a parameter like the iteration count. Then

$$\frac{d}{dt}L(\theta(t))=\left\langle\nabla_\theta L,\ \dot\theta\right\rangle.\qquad(1)$$

We want this negative, with absolute value as large as possible. For a fixed length of $$\dot\theta$$, the inner product is most negative when $$\nabla_\theta L$$ and $$\dot\theta$$ point in opposite directions (angle 180°):

$$\dot\theta=-\lambda\nabla_\theta L\qquad(\lambda>0).\qquad(2)$$

So the negative gradient really is the direction of fastest descent, and (2) is just gradient descent (part 1). Plugging (2) into (1):

$$\frac{d}{dt}L(\theta(t))=-\lambda\lVert\nabla_\theta L\rVert^2.\qquad(3)$$

As long as the learning rate is small enough (the ODE is simulated accurately) and $$\nabla_\theta L\ne 0$$, $$L$$ keeps going down until $$\nabla_\theta L=0$$. There it stops at a local minimum or a saddle point, never at a maximum. In practice we use SGD; mini-batch noise lowers the chance of staying at a saddle (saddles are not robust to noise), so SGD often does better than full-batch GD.

### More than one direction: RMSprop

We do not have to go in the steepest direction; any direction that lowers $$L$$ works. For example,

$$\dot\theta=-\operatorname{sign}(\nabla_\theta L),\qquad(4)$$

where sign acts on each component (giving $$-1$$, $$0$$ or $$1$$). Then (1) becomes

$$\frac{d}{dt}L(\theta(t))=-\lambda\lVert\nabla_\theta L\rVert_1,\qquad(5)$$

with $$\lVert x\rVert_1=\sum_{i=1}^n\lvert x_i\rvert$$ the L1 norm. This also makes the loss decrease, and in theory converges where $$\nabla_\theta L=0$$.

*Note:* (4) has no $$\lambda$$, while (5) has one; (4) is meant with a factor $$\lambda$$.

If no gradient component is zero,

$$\operatorname{sign}(\nabla_\theta L)=\frac{\nabla_\theta L}{\sqrt{\nabla_\theta L\otimes\nabla_\theta L}}.\qquad(6)$$

With (4), part 2 and a moving average, this is exactly RMSprop. So in adaptive optimizers, "the learning rate becomes a vector, so the step is no longer along the gradient" is not a flaw in itself.

### What goes wrong without the shortcut

Still, with careful tuning, adaptive methods usually end up worse than SGD, so they do have a flaw: you get ahead early and fall behind later.

- Adagrad sums (not averages) past squared gradients, so late learning rates go to 0: it **stops too early**.
- RMSprop: it **never stops**. Combining (4) and (6):

$$\dot\theta=-\frac{\nabla_\theta L}{\sqrt{\nabla_\theta L\otimes\nabla_\theta L}}.\qquad(7)$$

Every nonzero gradient component gives a component of $$\pm1$$, so the system has no fixed point and never stops. RMSprop eases this with a moving average in the denominator and an epsilon (to avoid division by zero). But that only eases it: the ODE is **not asymptotically stable**, so it often brushes past local minima. This is the real problem of adaptive learning rates.

### A home-made optimizer, aimed at the global minimum

Both (2) (rate (3)) and (7) (rate (5)) can only guarantee $$\nabla_\theta L=0$$, not the global minimum $$L(\theta)=0$$. Since we know the minimum is 0, use it:

$$\dot\theta=-\frac{\nabla_\theta L}{\lVert\nabla_\theta L\rVert^2}\,L.\qquad(8)$$

Then (1) becomes simply

$$\frac{d}{dt}L=-L,\qquad(9)$$

a linear ODE with solution $$L(t)=e^{-t}$$. As $$t\to+\infty$$, $$L(t)\to 0$$: the loss must go to zero.

*Note:* the general solution is $$L(t)=L(0)\,e^{-t}$$.

### Too good to be true?

At a local minimum with $$\nabla_\theta L=0$$ and $$L>0$$, the right side of (8) blows up. Fine in theory, impossible numerically, and adding an epsilon does not fix it. Rewrite (8) as

$$\dot\theta=-\frac{\nabla_\theta L}{\lVert\nabla_\theta L\rVert}\,L\times\frac{1}{\lVert\nabla_\theta L\rVert}.\qquad(10)$$

The factor $$1/\lVert\nabla_\theta L\rVert$$ is the singular part. Clip it:

$$
\begin{aligned}
\dot\theta=&-\frac{\nabla_\theta L}{\lVert\nabla_\theta L\rVert}\,L\\
&\times\min\left(\frac{1}{\lVert\nabla_\theta L\rVert},M\right),
\end{aligned}\qquad(11)
$$

with a constant $$M\gg 0$$. This does jump over some local minima. Example:

<figure class="tip-fig">
<svg viewBox="0 0 480 280" role="img" aria-label="Plot of f(x) = x(x-1)(x-3)^2 + 1.62276 on 0 to 4 with a global minimum near 0.41 and a local minimum at 3">
<rect x="60" y="15" width="400" height="220" fill="none" stroke="currentColor" stroke-width="1"/>
<line x1="60.0" y1="235" x2="60.0" y2="239" stroke="currentColor"/>
<text x="60.0" y="253" font-size="13" text-anchor="middle" fill="currentColor">0</text>
<line x1="160.0" y1="235" x2="160.0" y2="239" stroke="currentColor"/>
<text x="160.0" y="253" font-size="13" text-anchor="middle" fill="currentColor">1</text>
<line x1="260.0" y1="235" x2="260.0" y2="239" stroke="currentColor"/>
<text x="260.0" y="253" font-size="13" text-anchor="middle" fill="currentColor">2</text>
<line x1="360.0" y1="235" x2="360.0" y2="239" stroke="currentColor"/>
<text x="360.0" y="253" font-size="13" text-anchor="middle" fill="currentColor">3</text>
<line x1="460.0" y1="235" x2="460.0" y2="239" stroke="currentColor"/>
<text x="460.0" y="253" font-size="13" text-anchor="middle" fill="currentColor">4</text>
<line x1="56" y1="235.0" x2="60" y2="235.0" stroke="currentColor"/>
<text x="53" y="239.0" font-size="13" text-anchor="end" fill="currentColor">0</text>
<line x1="56" y1="172.1" x2="60" y2="172.1" stroke="currentColor"/>
<text x="53" y="176.1" font-size="13" text-anchor="end" fill="currentColor">4</text>
<line x1="56" y1="109.3" x2="60" y2="109.3" stroke="currentColor"/>
<text x="53" y="113.3" font-size="13" text-anchor="end" fill="currentColor">8</text>
<line x1="56" y1="46.4" x2="60" y2="46.4" stroke="currentColor"/>
<text x="53" y="50.4" font-size="13" text-anchor="end" fill="currentColor">12</text>
<text x="260.0" y="271" font-size="14" text-anchor="middle" fill="currentColor">x</text>
<text x="30" y="125.0" font-size="14" text-anchor="middle" fill="currentColor" transform="rotate(-90 30 125.0)">f(x)</text>
<path d="M60.0,209.5 L62.0,212.2 L64.0,214.8 L66.0,217.2 L68.0,219.4 L70.0,221.4 L72.0,223.3 L74.0,225.0 L76.0,226.5 L78.0,227.9 L80.0,229.2 L82.0,230.3 L84.0,231.3 L86.0,232.2 L88.0,232.9 L90.0,233.6 L92.0,234.1 L94.0,234.5 L96.0,234.7 L98.0,234.9 L100.0,235.0 L102.0,235.0 L104.0,234.9 L106.0,234.7 L108.0,234.4 L110.0,234.1 L112.0,233.6 L114.0,233.1 L116.0,232.6 L118.0,231.9 L120.0,231.2 L122.0,230.5 L124.0,229.7 L126.0,228.8 L128.0,227.9 L130.0,227.0 L132.0,226.0 L134.0,224.9 L136.0,223.9 L138.0,222.8 L140.0,221.7 L142.0,220.5 L144.0,219.4 L146.0,218.2 L148.0,217.0 L150.0,215.7 L152.0,214.5 L154.0,213.3 L156.0,212.0 L158.0,210.8 L160.0,209.5 L162.0,208.2 L164.0,207.0 L166.0,205.7 L168.0,204.5 L170.0,203.3 L172.0,202.0 L174.0,200.8 L176.0,199.6 L178.0,198.4 L180.0,197.3 L182.0,196.1 L184.0,195.0 L186.0,193.9 L188.0,192.8 L190.0,191.8 L192.0,190.8 L194.0,189.8 L196.0,188.8 L198.0,187.9 L200.0,187.0 L202.0,186.1 L204.0,185.3 L206.0,184.5 L208.0,183.7 L210.0,183.0 L212.0,182.3 L214.0,181.6 L216.0,181.0 L218.0,180.5 L220.0,179.9 L222.0,179.4 L224.0,179.0 L226.0,178.6 L228.0,178.2 L230.0,177.9 L232.0,177.6 L234.0,177.4 L236.0,177.2 L238.0,177.0 L240.0,176.9 L242.0,176.8 L244.0,176.8 L246.0,176.8 L248.0,176.9 L250.0,177.0 L252.0,177.1 L254.0,177.3 L256.0,177.5 L258.0,177.8 L260.0,178.1 L262.0,178.4 L264.0,178.8 L266.0,179.2 L268.0,179.6 L270.0,180.1 L272.0,180.6 L274.0,181.1 L276.0,181.7 L278.0,182.3 L280.0,182.9 L282.0,183.6 L284.0,184.3 L286.0,185.0 L288.0,185.7 L290.0,186.5 L292.0,187.2 L294.0,188.0 L296.0,188.8 L298.0,189.7 L300.0,190.5 L302.0,191.3 L304.0,192.2 L306.0,193.0 L308.0,193.9 L310.0,194.8 L312.0,195.6 L314.0,196.5 L316.0,197.3 L318.0,198.2 L320.0,199.0 L322.0,199.9 L324.0,200.7 L326.0,201.5 L328.0,202.3 L330.0,203.0 L332.0,203.7 L334.0,204.4 L336.0,205.1 L338.0,205.7 L340.0,206.3 L342.0,206.9 L344.0,207.4 L346.0,207.9 L348.0,208.3 L350.0,208.6 L352.0,208.9 L354.0,209.2 L356.0,209.4 L358.0,209.5 L360.0,209.5 L362.0,209.5 L364.0,209.3 L366.0,209.1 L368.0,208.9 L370.0,208.5 L372.0,208.0 L374.0,207.4 L376.0,206.8 L378.0,206.0 L380.0,205.1 L382.0,204.1 L384.0,202.9 L386.0,201.7 L388.0,200.3 L390.0,198.8 L392.0,197.1 L394.0,195.3 L396.0,193.4 L398.0,191.2 L400.0,189.0 L402.0,186.6 L404.0,184.0 L406.0,181.2 L408.0,178.3 L410.0,175.1 L412.0,171.8 L414.0,168.3 L416.0,164.6 L418.0,160.7 L420.0,156.5 L422.0,152.2 L424.0,147.6 L426.0,142.9 L428.0,137.8 L430.0,132.6 L432.0,127.1 L434.0,121.3 L436.0,115.3 L438.0,109.0 L440.0,102.5 L442.0,95.7 L444.0,88.6 L446.0,81.2 L448.0,73.5 L450.0,65.5 L452.0,57.3 L454.0,48.7 L456.0,39.7 L458.0,30.5 L460.0,20.9 L460.0,20.9" fill="none" stroke="currentColor" stroke-width="2" class="acc"/>
<text x="110" y="39" font-size="14" fill="currentColor">f(x) = x(x−1)(x−3)² + 1.62276</text>
<circle cx="101.0" cy="235.0" r="3.5" fill="currentColor"/>
<circle cx="360.0" cy="209.5" r="3.5" fill="currentColor"/>
<text x="109" y="227" font-size="13" fill="currentColor">global min x ≈ 0.41</text>
<text x="360" y="227" font-size="13" text-anchor="middle" fill="currentColor">local min x = 3</text>
</svg>
<figcaption>A one-variable function with two minima: global near x ≈ 0.41, local at x = 3.</figcaption>
</figure>

The global minimum is near $$x\approx 0.41$$ with value about 0; there is a worse local minimum at $$x=3$$. From $$x_0=4$$, plain gradient descent goes to $$x=3$$. With (11), also from $$x_0=4$$, after some oscillation it ends near $$x=0.41$$:

<figure class="tip-fig">
<svg viewBox="0 0 480 280" role="img" aria-label="Trajectory theta(t) of the clipped update starting at 4: it oscillates around 3, then drops and settles near 0.41">
<rect x="60" y="15" width="400" height="220" fill="none" stroke="currentColor" stroke-width="1"/>
<line x1="60.0" y1="235" x2="60.0" y2="239" stroke="currentColor"/>
<text x="60.0" y="253" font-size="13" text-anchor="middle" fill="currentColor">0</text>
<line x1="126.7" y1="235" x2="126.7" y2="239" stroke="currentColor"/>
<text x="126.7" y="253" font-size="13" text-anchor="middle" fill="currentColor">5</text>
<line x1="193.3" y1="235" x2="193.3" y2="239" stroke="currentColor"/>
<text x="193.3" y="253" font-size="13" text-anchor="middle" fill="currentColor">10</text>
<line x1="260.0" y1="235" x2="260.0" y2="239" stroke="currentColor"/>
<text x="260.0" y="253" font-size="13" text-anchor="middle" fill="currentColor">15</text>
<line x1="326.7" y1="235" x2="326.7" y2="239" stroke="currentColor"/>
<text x="326.7" y="253" font-size="13" text-anchor="middle" fill="currentColor">20</text>
<line x1="393.3" y1="235" x2="393.3" y2="239" stroke="currentColor"/>
<text x="393.3" y="253" font-size="13" text-anchor="middle" fill="currentColor">25</text>
<line x1="460.0" y1="235" x2="460.0" y2="239" stroke="currentColor"/>
<text x="460.0" y="253" font-size="13" text-anchor="middle" fill="currentColor">30</text>
<line x1="56" y1="235.0" x2="60" y2="235.0" stroke="currentColor"/>
<text x="53" y="239.0" font-size="13" text-anchor="end" fill="currentColor">0</text>
<line x1="56" y1="191.0" x2="60" y2="191.0" stroke="currentColor"/>
<text x="53" y="195.0" font-size="13" text-anchor="end" fill="currentColor">1</text>
<line x1="56" y1="147.0" x2="60" y2="147.0" stroke="currentColor"/>
<text x="53" y="151.0" font-size="13" text-anchor="end" fill="currentColor">2</text>
<line x1="56" y1="103.0" x2="60" y2="103.0" stroke="currentColor"/>
<text x="53" y="107.0" font-size="13" text-anchor="end" fill="currentColor">3</text>
<line x1="56" y1="59.0" x2="60" y2="59.0" stroke="currentColor"/>
<text x="53" y="63.0" font-size="13" text-anchor="end" fill="currentColor">4</text>
<line x1="56" y1="15.0" x2="60" y2="15.0" stroke="currentColor"/>
<text x="53" y="19.0" font-size="13" text-anchor="end" fill="currentColor">5</text>
<text x="260.0" y="271" font-size="14" text-anchor="middle" fill="currentColor">t</text>
<text x="30" y="125.0" font-size="14" text-anchor="middle" fill="currentColor" transform="rotate(-90 30 125.0)">θ(t)</text>
<path d="M60.0,59.0 L60.4,59.6 L60.8,60.2 L61.2,60.7 L61.6,61.3 L62.0,61.9 L62.4,62.4 L62.8,63.0 L63.2,63.5 L63.6,64.1 L64.0,64.6 L64.4,65.2 L64.8,65.7 L65.2,66.2 L65.6,66.8 L66.0,67.3 L66.4,67.8 L66.8,68.3 L67.2,68.9 L67.6,69.4 L68.0,69.9 L68.4,70.4 L68.8,70.9 L69.2,71.4 L69.6,71.9 L70.0,72.4 L70.4,72.9 L70.8,73.4 L71.2,73.9 L71.6,74.4 L72.0,74.9 L72.4,75.4 L72.8,75.9 L73.2,76.4 L73.6,76.9 L74.0,77.4 L74.4,77.9 L74.8,78.3 L75.2,78.8 L75.6,79.3 L76.0,79.8 L76.4,80.3 L76.8,80.8 L77.2,81.3 L77.6,81.8 L78.0,82.3 L78.4,82.8 L78.8,83.3 L79.2,83.8 L79.6,84.3 L80.0,84.8 L80.4,85.3 L80.8,85.8 L81.2,86.3 L81.6,86.9 L82.0,87.4 L82.4,88.0 L82.8,88.5 L83.2,89.1 L83.6,89.7 L84.0,90.3 L84.4,90.9 L84.8,91.5 L85.2,92.2 L85.6,92.9 L86.0,93.7 L86.4,94.5 L86.7,95.1 L86.9,95.7 L87.2,96.4 L87.5,97.1 L87.7,98.0 L88.0,99.0 L88.3,100.3 L88.4,101.2 L88.5,102.5 L88.7,108.0 L88.9,106.7 L89.1,105.9 L89.2,104.8 L89.3,103.3 L89.5,95.6 L89.7,96.3 L90.0,97.0 L90.3,97.8 L90.5,98.8 L90.8,100.1 L90.9,100.9 L91.1,102.1 L91.2,104.8 L91.3,103.3 L91.5,94.9 L91.7,95.5 L92.0,96.2 L92.3,96.9 L92.5,97.7 L92.8,98.6 L93.1,99.8 L93.2,100.6 L93.3,101.6 L93.5,103.4 L93.6,97.1 L93.9,98.0 L94.1,99.0 L94.4,100.3 L94.5,101.2 L94.7,102.6 L94.8,108.7 L95.1,107.5 L95.2,106.8 L95.3,106.0 L95.5,105.0 L95.6,103.7 L95.7,99.6 L95.9,100.4 L96.0,101.3 L96.1,102.8 L96.3,115.6 L96.5,114.8 L96.8,114.0 L97.1,113.2 L97.3,112.4 L97.6,111.6 L97.9,110.6 L98.1,109.7 L98.4,108.6 L98.7,107.4 L98.8,106.7 L98.9,105.9 L99.1,104.9 L99.2,103.5 L99.3,97.8 L99.6,98.7 L99.9,99.9 L100.0,100.7 L100.1,101.8 L100.3,104.0 L100.4,101.4 L100.5,102.9 L100.7,140.5 L100.8,139.7 L100.9,138.9 L101.1,138.2 L101.2,137.5 L101.3,136.8 L101.6,135.5 L101.9,134.3 L102.1,133.2 L102.4,132.1 L102.7,131.1 L102.9,130.1 L103.2,129.1 L103.5,128.2 L103.7,127.3 L104.0,126.4 L104.3,125.6 L104.5,124.8 L104.8,124.0 L105.1,123.2 L105.3,122.4 L105.6,121.6 L105.9,120.8 L106.1,120.1 L106.4,119.3 L106.7,118.6 L106.9,117.8 L107.2,117.1 L107.5,116.3 L107.7,115.6 L108.0,114.8 L108.3,114.0 L108.5,113.2 L108.8,112.4 L109.1,111.5 L109.3,110.6 L109.6,109.7 L109.9,108.6 L110.1,107.4 L110.3,106.7 L110.4,105.9 L110.5,104.9 L110.7,103.4 L110.8,95.8 L111.1,96.5 L111.3,97.3 L111.6,98.1 L111.9,99.2 L112.1,100.6 L112.3,101.6 L112.4,103.4 L112.5,96.5 L112.8,97.3 L113.1,98.2 L113.3,99.2 L113.6,100.6 L113.7,101.7 L113.9,103.6 L114.0,98.8 L114.3,100.1 L114.4,100.9 L114.5,102.2 L114.7,105.2 L114.8,103.9 L114.9,100.9 L115.1,102.1 L115.2,105.1 L115.3,103.8 L115.5,100.5 L115.6,101.5 L115.7,103.1 L115.9,85.3 L116.3,85.8 L116.7,86.4 L117.1,86.9 L117.5,87.4 L117.9,88.0 L118.3,88.5 L118.7,89.1 L119.1,89.7 L119.5,90.3 L119.9,90.9 L120.3,91.6 L120.7,92.3 L121.1,93.0 L121.5,93.7 L121.7,94.3 L122.0,94.8 L122.3,95.4 L122.5,96.1 L122.8,96.8 L123.1,97.6 L123.3,98.5 L123.6,99.7 L123.7,100.4 L123.9,101.3 L124.0,102.8 L124.1,117.7 L124.4,116.9 L124.7,116.2 L124.9,115.4 L125.2,114.6 L125.5,113.9 L125.7,113.1 L126.0,112.2 L126.3,111.4 L126.5,110.4 L126.8,109.5 L127.1,108.4 L127.3,107.1 L127.5,106.4 L127.6,105.5 L127.7,104.4 L127.9,102.4 L128.0,106.6 L128.1,105.8 L128.3,104.7 L128.4,103.1 L128.5,76.1 L128.9,76.6 L129.3,77.1 L129.7,77.6 L130.1,78.1 L130.5,78.6 L130.9,79.1 L131.3,79.6 L131.7,80.0 L132.1,80.5 L132.5,81.0 L132.9,81.5 L133.3,82.0 L133.7,82.5 L134.1,83.0 L134.5,83.5 L134.9,84.0 L135.3,84.5 L135.7,85.0 L136.1,85.5 L136.5,86.1 L136.9,86.6 L137.3,87.1 L137.7,87.7 L138.1,88.2 L138.5,88.8 L138.9,89.4 L139.3,90.0 L139.7,90.6 L140.1,91.2 L140.5,91.9 L140.9,92.6 L141.3,93.3 L141.7,94.1 L142.0,94.6 L142.3,95.2 L142.5,95.9 L142.8,96.5 L143.1,97.3 L143.3,98.2 L143.6,99.2 L143.9,100.7 L144.0,101.7 L144.1,103.7 L144.3,100.0 L144.4,100.8 L144.5,102.0 L144.7,104.4 L144.8,102.4 L144.9,106.8 L145.1,106.0 L145.2,105.1 L145.3,103.7 L145.5,100.2 L145.6,101.0 L145.7,102.3 L145.9,106.0 L146.0,105.0 L146.1,103.6 L146.3,99.2 L146.5,100.6 L146.7,101.6 L146.8,103.5 L146.9,97.8 L147.2,98.8 L147.5,100.1 L147.6,100.9 L147.7,102.1 L147.9,105.0 L148.0,103.7 L148.1,99.7 L148.3,100.5 L148.4,101.4 L148.5,103.0 L148.7,19.7 L148.9,20.2 L149.2,20.8 L149.5,21.4 L149.7,22.0 L150.0,22.6 L150.3,23.2 L150.5,23.7 L150.8,24.3 L151.1,24.9 L151.3,25.4 L151.6,26.0 L151.9,26.6 L152.1,27.1 L152.4,27.7 L152.7,28.2 L152.9,28.8 L153.2,29.3 L153.5,29.8 L153.7,30.4 L154.0,30.9 L154.4,31.7 L154.8,32.5 L155.2,33.3 L155.6,34.1 L156.0,34.8 L156.4,35.6 L156.8,36.4 L157.2,37.1 L157.6,37.9 L158.0,38.6 L158.4,39.3 L158.8,40.1 L159.2,40.8 L159.6,41.5 L160.0,42.2 L160.4,42.9 L160.8,43.6 L161.2,44.3 L161.6,45.0 L162.0,45.7 L162.4,46.4 L162.8,47.0 L163.2,47.7 L163.6,48.4 L164.0,49.0 L164.4,49.7 L164.8,50.3 L165.2,51.0 L165.6,51.6 L166.0,52.2 L166.4,52.9 L166.8,53.5 L167.2,54.1 L167.6,54.7 L168.0,55.3 L168.4,55.9 L168.8,56.5 L169.2,57.1 L169.6,57.7 L170.0,58.3 L170.4,58.9 L170.8,59.5 L171.2,60.1 L171.6,60.6 L172.0,61.2 L172.4,61.8 L172.8,62.3 L173.2,62.9 L173.6,63.4 L174.0,64.0 L174.4,64.5 L174.8,65.1 L175.2,65.6 L175.6,66.1 L176.0,66.7 L176.4,67.2 L176.8,67.7 L177.2,68.3 L177.6,68.8 L178.0,69.3 L178.4,69.8 L178.8,70.3 L179.2,70.8 L179.6,71.3 L180.0,71.8 L180.4,72.3 L180.8,72.8 L181.2,73.3 L181.6,73.8 L182.0,74.3 L182.4,74.8 L182.8,75.3 L183.2,75.8 L183.6,76.3 L184.0,76.8 L184.4,77.3 L184.8,77.8 L185.2,78.3 L185.6,78.8 L186.0,79.2 L186.4,79.7 L186.8,80.2 L187.2,80.7 L187.6,81.2 L188.0,81.7 L188.4,82.2 L188.8,82.7 L189.2,83.2 L189.6,83.7 L190.0,84.2 L190.4,84.7 L190.8,85.2 L191.2,85.7 L191.6,86.2 L192.0,86.8 L192.4,87.3 L192.8,87.9 L193.2,88.4 L193.6,89.0 L194.0,89.6 L194.4,90.2 L194.8,90.8 L195.2,91.4 L195.6,92.1 L196.0,92.8 L196.4,93.6 L196.8,94.4 L197.1,94.9 L197.3,95.5 L197.6,96.2 L197.9,96.9 L198.1,97.7 L198.4,98.7 L198.7,99.9 L198.8,100.7 L198.9,101.8 L199.1,103.8 L199.2,100.6 L199.3,101.6 L199.5,103.4 L199.6,97.3 L199.9,98.1 L200.1,99.2 L200.4,100.6 L200.5,101.6 L200.7,103.4 L200.8,96.5 L201.1,97.2 L201.3,98.1 L201.6,99.1 L201.9,100.5 L202.0,101.5 L202.1,103.3 L202.3,93.0 L202.7,93.8 L202.9,94.3 L203.2,94.9 L203.5,95.5 L203.7,96.2 L204.0,96.9 L204.3,97.7 L204.5,98.6 L204.8,99.8 L204.9,100.6 L205.1,101.7 L205.2,103.5 L205.3,98.5 L205.6,99.7 L205.7,100.4 L205.9,101.3 L206.0,102.9 L206.1,120.5 L206.4,119.8 L206.7,119.0 L206.9,118.3 L207.2,117.5 L207.5,116.8 L207.7,116.0 L208.0,115.2 L208.3,114.5 L208.5,113.7 L208.8,112.9 L209.1,112.0 L209.3,111.1 L209.6,110.2 L209.9,109.2 L210.1,108.1 L210.4,106.8 L210.5,106.0 L210.7,105.0 L210.8,103.6 L210.9,99.2 L211.2,100.6 L211.3,101.7 L211.5,103.6 L211.6,98.9 L211.9,100.2 L212.0,101.0 L212.1,102.3 L212.3,105.9 L212.4,104.9 L212.5,103.5 L212.7,98.4 L212.9,99.5 L213.1,100.2 L213.2,101.1 L213.3,102.4 L213.5,106.6 L213.6,105.8 L213.7,104.8 L213.9,103.2 L214.0,91.3 L214.4,91.9 L214.8,92.6 L215.2,93.4 L215.6,94.1 L215.9,94.7 L216.1,95.3 L216.4,95.9 L216.7,96.6 L216.9,97.4 L217.2,98.3 L217.5,99.4 L217.6,100.1 L217.7,100.9 L217.9,102.1 L218.0,105.0 L218.1,103.5 L218.3,98.6 L218.5,99.8 L218.7,100.6 L218.8,101.6 L218.9,103.5 L219.1,97.7 L219.3,98.6 L219.6,99.8 L219.7,100.6 L219.9,101.6 L220.0,103.5 L220.1,97.8 L220.4,98.8 L220.7,100.0 L220.8,100.9 L220.9,102.0 L221.1,104.6 L221.2,103.0 L221.3,199.3 L221.9,199.7 L222.4,200.1 L222.9,200.5 L223.5,200.9 L224.0,201.3 L224.5,201.6 L225.1,202.0 L225.6,202.4 L226.1,202.7 L226.7,203.0 L227.2,203.3 L227.7,203.7 L228.3,204.0 L228.8,204.3 L229.3,204.5 L229.9,204.8 L230.4,205.1 L230.9,205.4 L231.6,205.7 L232.3,206.0 L232.9,206.3 L233.6,206.6 L234.3,206.9 L234.9,207.2 L235.6,207.4 L236.3,207.7 L236.9,207.9 L237.6,208.2 L238.3,208.4 L238.9,208.7 L239.6,208.9 L240.3,209.1 L240.9,209.3 L241.6,209.5 L242.3,209.7 L242.9,209.9 L243.6,210.1 L244.3,210.3 L244.9,210.5 L245.6,210.6 L246.3,210.8 L246.9,211.0 L247.6,211.1 L248.3,211.3 L248.9,211.4 L249.6,211.6 L250.3,211.7 L250.9,211.9 L251.6,212.0 L252.4,212.2 L253.2,212.3 L254.0,212.5 L254.8,212.6 L255.6,212.7 L256.4,212.9 L257.2,213.0 L258.0,213.1 L258.8,213.3 L259.6,213.4 L260.4,213.5 L261.2,213.6 L262.0,213.7 L262.8,213.8 L263.6,213.9 L264.4,214.0 L265.2,214.1 L266.0,214.2 L266.8,214.3 L267.6,214.4 L268.4,214.4 L269.2,214.5 L270.0,214.6 L270.8,214.7 L271.6,214.8 L272.4,214.8 L273.2,214.9 L274.0,215.0 L274.8,215.0 L275.6,215.1 L276.4,215.1 L277.2,215.2 L278.0,215.3 L278.8,215.3 L279.6,215.4 L280.4,215.4 L281.2,215.5 L282.0,215.5 L282.8,215.6 L283.6,215.6 L284.4,215.7 L285.2,215.7 L286.0,215.7 L286.8,215.8 L287.6,215.8 L288.4,215.9 L289.2,215.9 L290.0,215.9 L290.8,216.0 L291.6,216.0 L292.4,216.0 L293.2,216.1 L294.0,216.1 L294.8,216.1 L295.6,216.2 L296.4,216.2 L297.2,216.2 L298.0,216.2 L298.8,216.3 L299.6,216.3 L300.4,216.3 L301.2,216.3 L302.0,216.4 L302.8,216.4 L303.6,216.4 L304.4,216.4 L305.2,216.4 L306.0,216.5 L306.8,216.5 L307.6,216.5 L308.4,216.5 L309.2,216.5 L310.0,216.6 L310.8,216.6 L311.6,216.6 L312.4,216.6 L313.2,216.6 L314.0,216.6 L314.8,216.6 L315.6,216.7 L316.4,216.7 L317.2,216.7 L318.0,216.7 L318.8,216.7 L319.6,216.7 L320.4,216.7 L321.2,216.7 L322.0,216.7 L322.8,216.8 L323.6,216.8 L324.4,216.8 L325.2,216.8 L326.0,216.8 L326.8,216.8 L327.6,216.8 L328.4,216.8 L329.2,216.8 L330.0,216.8 L330.8,216.8 L331.6,216.9 L332.4,216.9 L333.2,216.9 L334.0,216.9 L334.8,216.9 L335.6,216.9 L336.4,216.9 L337.2,216.9 L338.0,216.9 L338.8,216.9 L339.6,216.9 L340.4,216.9 L341.2,216.9 L342.0,216.9 L342.8,216.9 L343.6,216.9 L344.4,216.9 L345.2,217.0 L346.0,217.0 L346.8,217.0 L347.6,217.0 L348.4,217.0 L349.2,217.0 L350.0,217.0 L350.8,217.0 L351.6,217.0 L352.4,217.0 L353.2,217.0 L354.0,217.0 L354.8,217.0 L355.6,217.0 L356.4,217.0 L357.2,217.0 L358.0,217.0 L358.8,217.0 L359.6,217.0 L360.4,217.0 L361.2,217.0 L362.0,217.0 L362.8,217.0 L363.6,217.0 L364.4,217.0 L365.2,217.0 L366.0,217.0 L366.8,217.0 L367.6,217.0 L368.4,217.0 L369.2,217.0 L370.0,217.0 L370.8,217.0 L371.6,217.0 L372.4,217.0 L373.2,217.0 L374.0,217.0 L374.8,217.0 L375.6,217.1 L376.4,217.1 L377.2,217.1 L378.0,217.1 L378.8,217.1 L379.6,217.1 L380.4,217.1 L381.2,217.1 L382.0,217.1 L382.8,217.1 L383.6,217.1 L384.4,217.1 L385.2,217.1 L386.0,217.1 L386.8,217.1 L387.6,217.1 L388.4,217.1 L389.2,217.1 L390.0,217.1 L390.8,217.1 L391.6,217.1 L392.4,217.1 L393.2,217.1 L393.3,217.1" fill="none" stroke="currentColor" stroke-width="1.5" class="acc"/>
<text x="273" y="165" font-size="13" fill="currentColor">settles near θ ≈ 0.41</text>
</svg>
<figcaption>θ(t) under (11) from θ₀ = 4 (h = 0.01, M = 1000): it wanders near 3, then jumps out and settles near 0.41.</figcaption>
</figure>

Code for the plot (Python 2 as in the original; the derivative is $$g=f'$$):

```python
import numpy as np
import matplotlib.pyplot as plt


def f(x):
    return x * (x - 1) * (x - 3) * (x - 3) + 1.62276

def g(x):
    return -9 + 30 * x - 21 * x**2 + 4 * x**3

ts = [0]
xs = [4]
h = 0.01
H = 2500

for i in range(H):
    x = xs[-1]
    delta = -np.sign(g(x)) * min(abs(g(x)) / g(x)**2, 1000) * f(x)
    x += delta * h
    xs.append(x)
    ts.append(ts[-1] + h)

print f(xs[-1])
plt.figure()
plt.clf()
plt.plot(ts, xs, 'g')
plt.legend()
plt.xlabel('$t$')
plt.ylabel('$\\theta(t)$')
plt.show()
```

It looks nice but has little practical value. To be sure of escaping every local minimum, $$M$$ must be large (so (11) stays close to (10)) and there must be enough steps. Under those conditions, simply adding Gaussian noise to gradient descent works as well: part 1 showed that with Gaussian gradient noise, the global minimum is reached with probability (also given enough steps).

(Added later: Polyak studied learning rates of the form (8) long ago; search "Polyak step size", e.g. *Revisiting the Polyak step size* and *Generalized Polyak Step Size for First Order Optimization with Momentum*.)

### Summary

The usual route to optimizers starts from convex optimization and applies the results loosely to non-convex cases. Convexity helps proofs, but deep learning is non-convex almost everywhere, so that advantage is gone. A lighter view is a dynamical system, i.e. a system of ODEs. This view has more uses ahead, such as GAN convergence and "neural ODEs".
