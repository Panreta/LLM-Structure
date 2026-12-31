---
title: "SGD and momentum as ODE solvers"
topic: "Dynamics and optimization"
order: 4
type: pdf
file: "assets/tips/004.pdf"
pages: 8
note: "Su Jianlin shows gradient descent is the Euler method for the ODE dθ/dt = -∇L(θ), and that momentum (and Nesterov) come from a leapfrog, second-order-accurate discretization of the damped system θ'' + λθ' = -∇L(θ)."
source: "Su Jianlin, spaces.ac.cn/archives/5655 (Scientific Spaces)"
---

*Condensed from Su Jianlin, "Optimization algorithms from a dynamics view (1): from SGD to momentum", Scientific Spaces, 2018-06-27, spaces.ac.cn/archives/5655.*

The post looks at SGD, with momentum and Nesterov, as a dynamical system. It gives heuristic answers to: why SGD works, whether a larger batch is better, how to set the learning rate, how momentum speeds things up, and why Nesterov is a bit better.

### Gradient descent as an ODE solver

Let $$S$$ be the training set and $$L(x;\theta)$$ the loss of one sample $$x$$. The loss function is

$$L(\theta)=\frac{1}{\lvert S\rvert}\sum_{x\in S}L(x;\theta).\qquad(1)$$

The final goal is a global minimum of $$L(\theta)$$.

Gradient descent with learning rate $$\gamma>0$$:

$$\theta_{n+1}=\theta_n-\gamma\nabla_\theta L(\theta_n).\qquad(2)$$

Here $$\gamma$$ is also the step size (later we will see the two need not be equal). Since $$\gamma\ll 1$$, rewrite (2) as

$$\frac{\theta_{n+1}-\theta_n}{\gamma}=-\nabla_\theta L(\theta_n).\qquad(3)$$

The left side approximates the time derivative of $$\theta(t)$$, giving the ODE

$$\dot\theta=-\nabla_\theta L(\theta).\qquad(4)$$

So (2) is the Euler method for (4). **Gradient descent is the Euler method applied to the dynamical system (4).** System (4) converges to a fixed point ($$\dot\theta=0$$), and a stable fixed point is a local minimum (not always the global one).

### From GD to SGD to an SDE

Full-batch GD needs all samples for each step, which is too costly for large data. SGD takes a random subset $$R\subseteq S$$:

$$L_R(\theta)=\frac{1}{\lvert R\rvert}\sum_{x\in R}L(x;\theta),\qquad(5)$$

$$\theta_{n+1}=\theta_n-\gamma\nabla_\theta L_R(\theta_n).\qquad(6)$$

$$\nabla_\theta L_R$$ is only an estimate of $$\nabla_\theta L$$. Assume, as a rough semi-quantitative model, that

$$\nabla_\theta L(\theta_n)-\nabla_\theta L_R(\theta_n)=\xi_n\qquad(7)$$

is normal with variance $$\sigma^2$$. Then SGD adds Gaussian noise to (4):

$$\dot\theta=-\nabla_\theta L(\theta)+\sigma\xi,\qquad(8)$$

with $$\xi$$ standard normal. The ODE has become an SDE, a **Langevin equation**. (The noise also comes from the finite learning rate, not only from the subset.)

The solution is now random. Its equilibrium distribution is

$$P(\theta)\sim\exp\left(-\frac{L(\theta)}{\sigma^2}\right).\qquad(9)$$

### What this suggests

- $$\theta$$ is now a distribution. The minima of $$L(\theta)$$ are the maxima of $$P(\theta)$$. Run long enough, $$\theta$$ can visit every value, with more weight in each "pit" of $$L$$.
- $$\sigma^2$$ is the gradient variance, which depends on batch size: by (7), a larger batch gives a smaller variance.
- In (9), a larger $$\sigma^2$$ makes $$P(\theta)$$ flatter, closer to uniform, so $$\theta$$ roams. A smaller $$\sigma^2$$ makes the minima stand out, and $$\theta$$ may get stuck in one pit.

<figure class="tip-fig">
<svg viewBox="0 0 480 230" role="img" aria-label="Loss curve with a shallow and a deep minimum, and the matching distributions for small and large noise">
<rect x="10" y="30" width="220" height="170" fill="none" stroke="currentColor" stroke-width="1"/>
<path d="M20.0,40.0 L21.0,43.6 L22.0,50.0 L23.0,56.1 L24.0,62.0 L25.0,67.6 L26.0,73.0 L27.0,78.1 L28.0,83.0 L29.0,87.7 L30.0,92.1 L31.0,96.4 L32.0,100.4 L33.0,104.2 L34.0,107.9 L35.0,111.3 L36.0,114.5 L37.0,117.6 L38.0,120.4 L39.0,123.2 L40.0,125.7 L41.0,128.1 L42.0,130.3 L43.0,132.3 L44.0,134.2 L45.0,136.0 L46.0,137.6 L47.0,139.1 L48.0,140.5 L49.0,141.7 L50.0,142.9 L51.0,143.9 L52.0,144.8 L53.0,145.6 L54.0,146.2 L55.0,146.8 L56.0,147.3 L57.0,147.7 L58.0,148.0 L59.0,148.3 L60.0,148.4 L61.0,148.5 L62.0,148.5 L63.0,148.4 L64.0,148.3 L65.0,148.1 L66.0,147.9 L67.0,147.6 L68.0,147.2 L69.0,146.8 L70.0,146.4 L71.0,145.9 L72.0,145.4 L73.0,144.8 L74.0,144.2 L75.0,143.6 L76.0,143.0 L77.0,142.3 L78.0,141.6 L79.0,140.9 L80.0,140.2 L81.0,139.5 L82.0,138.8 L83.0,138.0 L84.0,137.3 L85.0,136.6 L86.0,135.8 L87.0,135.1 L88.0,134.3 L89.0,133.6 L90.0,132.9 L91.0,132.2 L92.0,131.5 L93.0,130.8 L94.0,130.1 L95.0,129.4 L96.0,128.8 L97.0,128.2 L98.0,127.6 L99.0,127.1 L100.0,126.5 L101.0,126.0 L102.0,125.5 L103.0,125.1 L104.0,124.6 L105.0,124.2 L106.0,123.9 L107.0,123.6 L108.0,123.3 L109.0,123.0 L110.0,122.8 L111.0,122.6 L112.0,122.5 L113.0,122.4 L114.0,122.3 L115.0,122.3 L116.0,122.3 L117.0,122.3 L118.0,122.4 L119.0,122.6 L120.0,122.7 L121.0,123.0 L122.0,123.2 L123.0,123.5 L124.0,123.9 L125.0,124.2 L126.0,124.7 L127.0,125.1 L128.0,125.6 L129.0,126.2 L130.0,126.8 L131.0,127.4 L132.0,128.0 L133.0,128.7 L134.0,129.5 L135.0,130.3 L136.0,131.1 L137.0,131.9 L138.0,132.8 L139.0,133.7 L140.0,134.6 L141.0,135.6 L142.0,136.6 L143.0,137.6 L144.0,138.7 L145.0,139.8 L146.0,140.9 L147.0,142.0 L148.0,143.2 L149.0,144.3 L150.0,145.5 L151.0,146.7 L152.0,148.0 L153.0,149.2 L154.0,150.4 L155.0,151.7 L156.0,153.0 L157.0,154.2 L158.0,155.5 L159.0,156.8 L160.0,158.0 L161.0,159.3 L162.0,160.5 L163.0,161.8 L164.0,163.0 L165.0,164.3 L166.0,165.5 L167.0,166.6 L168.0,167.8 L169.0,169.0 L170.0,170.1 L171.0,171.1 L172.0,172.2 L173.0,173.2 L174.0,174.2 L175.0,175.1 L176.0,176.0 L177.0,176.8 L178.0,177.6 L179.0,178.3 L180.0,179.0 L181.0,179.6 L182.0,180.1 L183.0,180.6 L184.0,181.0 L185.0,181.3 L186.0,181.5 L187.0,181.6 L188.0,181.7 L189.0,181.6 L190.0,181.5 L191.0,181.3 L192.0,180.9 L193.0,180.4 L194.0,179.9 L195.0,179.2 L196.0,178.4 L197.0,177.4 L198.0,176.3 L199.0,175.1 L200.0,173.7 L201.0,172.2 L202.0,170.6 L203.0,168.7 L204.0,166.8 L205.0,164.6 L206.0,162.3 L207.0,159.8 L208.0,157.1 L209.0,154.2 L210.0,151.2 L211.0,147.9 L212.0,144.4 L213.0,140.8 L214.0,136.9 L215.0,132.8 L216.0,128.4 L217.0,123.9 L218.0,119.0 L219.0,114.0 L220.0,108.7" fill="none" stroke="currentColor" stroke-width="2" class="acc"/>
<text x="120" y="22" font-size="14" text-anchor="middle" fill="currentColor">L(θ)</text>
<text x="120" y="218" font-size="14" text-anchor="middle" fill="currentColor">θ</text>
<rect x="250" y="30" width="220" height="170" fill="none" stroke="currentColor" stroke-width="1"/>
<path d="M260.0,190.0 L261.0,190.0 L262.0,190.0 L263.0,190.0 L264.0,190.0 L265.0,189.9 L266.0,189.9 L267.0,189.9 L268.0,189.8 L269.0,189.8 L270.0,189.7 L271.0,189.6 L272.0,189.5 L273.0,189.3 L274.0,189.1 L275.0,188.9 L276.0,188.6 L277.0,188.3 L278.0,187.9 L279.0,187.4 L280.0,187.0 L281.0,186.4 L282.0,185.8 L283.0,185.2 L284.0,184.5 L285.0,183.8 L286.0,183.1 L287.0,182.3 L288.0,181.6 L289.0,180.8 L290.0,180.1 L291.0,179.4 L292.0,178.7 L293.0,178.1 L294.0,177.5 L295.0,177.0 L296.0,176.6 L297.0,176.2 L298.0,175.9 L299.0,175.7 L300.0,175.5 L301.0,175.4 L302.0,175.4 L303.0,175.5 L304.0,175.6 L305.0,175.8 L306.0,176.1 L307.0,176.3 L308.0,176.7 L309.0,177.0 L310.0,177.4 L311.0,177.8 L312.0,178.2 L313.0,178.7 L314.0,179.1 L315.0,179.6 L316.0,180.0 L317.0,180.5 L318.0,180.9 L319.0,181.3 L320.0,181.7 L321.0,182.1 L322.0,182.5 L323.0,182.9 L324.0,183.2 L325.0,183.6 L326.0,183.9 L327.0,184.2 L328.0,184.5 L329.0,184.8 L330.0,185.0 L331.0,185.3 L332.0,185.5 L333.0,185.7 L334.0,185.9 L335.0,186.1 L336.0,186.2 L337.0,186.4 L338.0,186.5 L339.0,186.7 L340.0,186.8 L341.0,186.9 L342.0,187.0 L343.0,187.1 L344.0,187.2 L345.0,187.2 L346.0,187.3 L347.0,187.4 L348.0,187.4 L349.0,187.5 L350.0,187.5 L351.0,187.5 L352.0,187.6 L353.0,187.6 L354.0,187.6 L355.0,187.6 L356.0,187.6 L357.0,187.6 L358.0,187.6 L359.0,187.5 L360.0,187.5 L361.0,187.5 L362.0,187.4 L363.0,187.4 L364.0,187.3 L365.0,187.2 L366.0,187.2 L367.0,187.1 L368.0,187.0 L369.0,186.9 L370.0,186.7 L371.0,186.6 L372.0,186.4 L373.0,186.3 L374.0,186.1 L375.0,185.8 L376.0,185.6 L377.0,185.3 L378.0,185.1 L379.0,184.7 L380.0,184.4 L381.0,184.0 L382.0,183.6 L383.0,183.1 L384.0,182.6 L385.0,182.0 L386.0,181.4 L387.0,180.7 L388.0,179.9 L389.0,179.0 L390.0,178.1 L391.0,177.1 L392.0,175.9 L393.0,174.7 L394.0,173.3 L395.0,171.8 L396.0,170.2 L397.0,168.4 L398.0,166.4 L399.0,164.3 L400.0,161.9 L401.0,159.4 L402.0,156.6 L403.0,153.6 L404.0,150.4 L405.0,146.9 L406.0,143.2 L407.0,139.2 L408.0,135.0 L409.0,130.5 L410.0,125.8 L411.0,120.8 L412.0,115.6 L413.0,110.3 L414.0,104.8 L415.0,99.2 L416.0,93.5 L417.0,87.8 L418.0,82.2 L419.0,76.7 L420.0,71.4 L421.0,66.4 L422.0,61.8 L423.0,57.7 L424.0,54.1 L425.0,51.2 L426.0,49.0 L427.0,47.6 L428.0,47.1 L429.0,47.6 L430.0,49.0 L431.0,51.3 L432.0,54.6 L433.0,58.8 L434.0,63.9 L435.0,69.8 L436.0,76.4 L437.0,83.6 L438.0,91.2 L439.0,99.2 L440.0,107.3 L441.0,115.5 L442.0,123.5 L443.0,131.4 L444.0,138.8 L445.0,145.9 L446.0,152.4 L447.0,158.3 L448.0,163.6 L449.0,168.4 L450.0,172.5 L451.0,176.0 L452.0,179.0 L453.0,181.4 L454.0,183.4 L455.0,185.1 L456.0,186.3 L457.0,187.3 L458.0,188.1 L459.0,188.6 L460.0,189.1" fill="none" stroke="currentColor" stroke-width="2" class="acc"/>
<path d="M260.0,188.6 L261.0,188.4 L262.0,188.1 L263.0,187.7 L264.0,187.3 L265.0,186.9 L266.0,186.4 L267.0,185.9 L268.0,185.3 L269.0,184.7 L270.0,184.0 L271.0,183.3 L272.0,182.5 L273.0,181.7 L274.0,180.9 L275.0,180.0 L276.0,179.1 L277.0,178.2 L278.0,177.2 L279.0,176.3 L280.0,175.3 L281.0,174.4 L282.0,173.4 L283.0,172.5 L284.0,171.5 L285.0,170.6 L286.0,169.8 L287.0,169.0 L288.0,168.2 L289.0,167.4 L290.0,166.7 L291.0,166.1 L292.0,165.5 L293.0,165.0 L294.0,164.6 L295.0,164.2 L296.0,163.8 L297.0,163.5 L298.0,163.3 L299.0,163.1 L300.0,163.0 L301.0,163.0 L302.0,163.0 L303.0,163.0 L304.0,163.1 L305.0,163.3 L306.0,163.4 L307.0,163.6 L308.0,163.9 L309.0,164.2 L310.0,164.5 L311.0,164.8 L312.0,165.1 L313.0,165.5 L314.0,165.9 L315.0,166.3 L316.0,166.7 L317.0,167.1 L318.0,167.5 L319.0,167.9 L320.0,168.3 L321.0,168.7 L322.0,169.2 L323.0,169.6 L324.0,170.0 L325.0,170.4 L326.0,170.7 L327.0,171.1 L328.0,171.5 L329.0,171.9 L330.0,172.2 L331.0,172.5 L332.0,172.9 L333.0,173.2 L334.0,173.5 L335.0,173.8 L336.0,174.0 L337.0,174.3 L338.0,174.5 L339.0,174.8 L340.0,175.0 L341.0,175.2 L342.0,175.4 L343.0,175.6 L344.0,175.7 L345.0,175.9 L346.0,176.0 L347.0,176.1 L348.0,176.2 L349.0,176.3 L350.0,176.4 L351.0,176.5 L352.0,176.5 L353.0,176.6 L354.0,176.6 L355.0,176.6 L356.0,176.6 L357.0,176.6 L358.0,176.5 L359.0,176.5 L360.0,176.4 L361.0,176.3 L362.0,176.2 L363.0,176.1 L364.0,176.0 L365.0,175.9 L366.0,175.7 L367.0,175.5 L368.0,175.3 L369.0,175.1 L370.0,174.9 L371.0,174.6 L372.0,174.4 L373.0,174.1 L374.0,173.7 L375.0,173.4 L376.0,173.0 L377.0,172.7 L378.0,172.2 L379.0,171.8 L380.0,171.3 L381.0,170.9 L382.0,170.3 L383.0,169.8 L384.0,169.2 L385.0,168.6 L386.0,168.0 L387.0,167.3 L388.0,166.6 L389.0,165.8 L390.0,165.0 L391.0,164.2 L392.0,163.4 L393.0,162.5 L394.0,161.5 L395.0,160.6 L396.0,159.6 L397.0,158.5 L398.0,157.4 L399.0,156.3 L400.0,155.1 L401.0,153.9 L402.0,152.7 L403.0,151.4 L404.0,150.1 L405.0,148.8 L406.0,147.5 L407.0,146.1 L408.0,144.7 L409.0,143.3 L410.0,141.9 L411.0,140.5 L412.0,139.1 L413.0,137.7 L414.0,136.3 L415.0,135.0 L416.0,133.6 L417.0,132.4 L418.0,131.2 L419.0,130.0 L420.0,128.9 L421.0,127.9 L422.0,127.1 L423.0,126.3 L424.0,125.6 L425.0,125.1 L426.0,124.7 L427.0,124.4 L428.0,124.4 L429.0,124.4 L430.0,124.7 L431.0,125.1 L432.0,125.7 L433.0,126.5 L434.0,127.5 L435.0,128.6 L436.0,130.0 L437.0,131.5 L438.0,133.1 L439.0,135.0 L440.0,136.9 L441.0,139.0 L442.0,141.2 L443.0,143.6 L444.0,146.0 L445.0,148.4 L446.0,150.9 L447.0,153.4 L448.0,156.0 L449.0,158.5 L450.0,161.0 L451.0,163.4 L452.0,165.7 L453.0,168.0 L454.0,170.2 L455.0,172.3 L456.0,174.2 L457.0,176.0 L458.0,177.7 L459.0,179.3 L460.0,180.7" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 3" class="warm"/>
<text x="416" y="51" font-size="14" text-anchor="end" fill="currentColor">small σ</text>
<text x="388" y="129" font-size="14" text-anchor="end" fill="currentColor">large σ</text>
<text x="360.0" y="22" font-size="14" text-anchor="middle" fill="currentColor">P(θ) ∝ exp(−L(θ)/σ²)</text>
<text x="360.0" y="218" font-size="14" text-anchor="middle" fill="currentColor">θ</text>
</svg>
<figcaption>Left: a loss L(θ) with a shallow and a deep minimum. Right: P(θ) ∝ exp(−L/σ²); small σ (solid) peaks sharply at the deep minimum, large σ (dashed) is flatter.</figcaption>
</figure>

So, in theory: start with a small batch (large $$\sigma^2$$, near-uniform, explore widely). As training goes on and we get near a good region, lower the variance so the minima stand out: **if possible, increase the batch size slowly during training.** This partly explains Google's result on increasing batch size instead of decaying the learning rate. In practice a bigger batch costs more, so one usually grows it to some level and stops.

Also, in the steady descent phase, each step $$\gamma$$ should not exceed the width of the pit, and a smaller $$\sigma^2$$ means a narrower pit. So the learning rate should also decrease over time. A large $$\gamma$$ itself adds noise, so lowering $$\sigma^2$$ also means lowering the learning rate.

> When conditions allow: start SGD with a small batch size and a large learning rate, then slowly increase the batch size and decrease the learning rate.

How fast to change them is left to the practitioner's skill.

### Momentum: from first order to second order

SGD and GD have the same update form, so to speed up SGD we speed up GD and then swap in the stochastic gradient. GD turns minimizing $$L$$ into solving the first-order ODE (4). Why first order? Try a second-order system:

$$\ddot\theta+\lambda\dot\theta=-\nabla_\theta L(\theta).\qquad(10)$$

This is a real (Newtonian) mechanical system; $$\lambda>0$$ acts like friction.

Fixed points: (10) settles where $$\ddot\theta=\dot\theta=0$$, again a minimum of $$L$$. Think of a ball rolling down a hill: it drops into a valley, climbs a bit, and friction makes it stop in a valley. Unless the algorithm never stops, it stops in a valley (or, with small probability, a peak or saddle), never halfway up a slope, because energy left there would turn into kinetic energy. So convergence is the same as first-order GD; we only compare the speed.

### GD + momentum

Rewrite (10) as

$$\dot\theta=\eta,\qquad \dot\eta=-\lambda\eta-\nabla_\theta L(\theta).\qquad(11)$$

Discretize $$\dot\theta\approx(\theta_{n+1}-\theta_n)/\gamma$$ (12). As a derivative at time $$n$$ this is only first-order accurate, $$O(\gamma)$$; as a derivative at time $$n+\tfrac12$$ it is second-order, $$O(\gamma^2)$$. So more precisely

$$\frac{\theta_{n+1}-\theta_n}{\gamma}=\eta_{n+1/2}.\qquad(13)$$

From the second equation of (11), also second-order:

$$
\begin{aligned}
\frac{\eta_{n+1/2}-\eta_{n-1/2}}{\gamma}=&-\lambda\,\frac{\eta_{n+1/2}+\eta_{n-1/2}}{2}\\
&-\nabla_\theta L(\theta_n).\qquad(14)
\end{aligned}
$$

Here $$(\eta_{n+1/2}+\eta_{n-1/2})/2=\eta_n$$; all three approximations are $$O(\gamma^2)$$. Set

$$
\begin{gathered}
v_{n+1}=\gamma\eta_{n+1/2},\\
\beta=\frac{1-\lambda\gamma/2}{1+\lambda\gamma/2},\qquad \alpha=\frac{\gamma^2}{1+\lambda\gamma/2}.
\end{gathered}\qquad(15)
$$

Then (13) and (14) give

$$
\begin{aligned}
\theta_{n+1}&=\theta_n+v_{n+1},\\
v_{n+1}&=\beta v_n-\alpha\nabla_\theta L(\theta_n).
\end{aligned}\qquad(16)
$$

This is GD with momentum. In numerical analysis it is the **leapfrog** method.

### How does it speed things up?

- GD (2): learning rate $$\gamma$$, step $$\gamma$$, accuracy $$O(\gamma)$$.
- Momentum: learning rate $$\alpha\approx\gamma^2$$, step $$\gamma$$, accuracy $$O(\gamma^2)=O(\alpha)$$.

So for the same learning rate $$\alpha$$ and the same accuracy, momentum moves with step $$\sqrt\alpha$$ while GD moves with step $$\alpha$$. Since the learning rate is below 1, $$\sqrt\alpha>\alpha$$.

> One reason momentum speeds things up: at the same learning rate and with no loss of accuracy, it moves with a larger step.

<figure class="tip-fig">
<svg viewBox="0 0 480 290" role="img" aria-label="Loss curve with start point A, shallow minimum B, hill top C and deep minimum D">
<path d="M30.0,40.0 L32.1,45.0 L34.2,54.0 L36.3,62.6 L38.4,70.8 L40.5,78.7 L42.6,86.2 L44.7,93.4 L46.8,100.2 L48.9,106.8 L51.0,113.0 L53.1,118.9 L55.2,124.6 L57.3,129.9 L59.4,135.0 L61.5,139.8 L63.6,144.3 L65.7,148.6 L67.8,152.6 L69.9,156.4 L72.0,160.0 L74.1,163.3 L76.2,166.4 L78.3,169.3 L80.4,171.9 L82.5,174.4 L84.6,176.7 L86.7,178.8 L88.8,180.7 L90.9,182.4 L93.0,184.0 L95.1,185.4 L97.2,186.7 L99.3,187.8 L101.4,188.7 L103.5,189.6 L105.6,190.2 L107.7,190.8 L109.8,191.2 L111.9,191.6 L114.0,191.8 L116.1,191.9 L118.2,191.9 L120.3,191.8 L122.4,191.6 L124.5,191.3 L126.6,191.0 L128.7,190.6 L130.8,190.1 L132.9,189.5 L135.0,188.9 L137.1,188.2 L139.2,187.5 L141.3,186.7 L143.4,185.9 L145.5,185.1 L147.6,184.2 L149.7,183.2 L151.8,182.3 L153.9,181.3 L156.0,180.3 L158.1,179.3 L160.2,178.3 L162.3,177.3 L164.4,176.2 L166.5,175.2 L168.6,174.1 L170.7,173.1 L172.8,172.1 L174.9,171.0 L177.0,170.0 L179.1,169.0 L181.2,168.0 L183.3,167.1 L185.4,166.1 L187.5,165.2 L189.6,164.3 L191.7,163.5 L193.8,162.7 L195.9,161.9 L198.0,161.1 L200.1,160.4 L202.2,159.7 L204.3,159.1 L206.4,158.5 L208.5,157.9 L210.6,157.4 L212.7,157.0 L214.8,156.6 L216.9,156.2 L219.0,155.9 L221.1,155.7 L223.2,155.5 L225.3,155.3 L227.4,155.2 L229.5,155.2 L231.6,155.2 L233.7,155.3 L235.8,155.4 L237.9,155.6 L240.0,155.8 L242.1,156.2 L244.2,156.5 L246.3,156.9 L248.4,157.4 L250.5,157.9 L252.6,158.5 L254.7,159.2 L256.8,159.9 L258.9,160.7 L261.0,161.5 L263.1,162.3 L265.2,163.3 L267.3,164.2 L269.4,165.3 L271.5,166.4 L273.6,167.5 L275.7,168.7 L277.8,169.9 L279.9,171.2 L282.0,172.5 L284.1,173.8 L286.2,175.2 L288.3,176.7 L290.4,178.2 L292.5,179.7 L294.6,181.2 L296.7,182.8 L298.8,184.4 L300.9,186.1 L303.0,187.7 L305.1,189.4 L307.2,191.1 L309.3,192.9 L311.4,194.6 L313.5,196.4 L315.6,198.1 L317.7,199.9 L319.8,201.7 L321.9,203.5 L324.0,205.2 L326.1,207.0 L328.2,208.8 L330.3,210.5 L332.4,212.2 L334.5,214.0 L336.6,215.6 L338.7,217.3 L340.8,218.9 L342.9,220.5 L345.0,222.1 L347.1,223.6 L349.2,225.1 L351.3,226.5 L353.4,227.8 L355.5,229.1 L357.6,230.4 L359.7,231.5 L361.8,232.6 L363.9,233.6 L366.0,234.6 L368.1,235.4 L370.2,236.2 L372.3,236.8 L374.4,237.3 L376.5,237.8 L378.6,238.1 L380.7,238.3 L382.8,238.4 L384.9,238.3 L387.0,238.1 L389.1,237.8 L391.2,237.3 L393.3,236.6 L395.4,235.8 L397.5,234.8 L399.6,233.7 L401.7,232.4 L403.8,230.8 L405.9,229.1 L408.0,227.2 L410.1,225.1 L412.2,222.8 L414.3,220.2 L416.4,217.5 L418.5,214.5 L420.6,211.2 L422.7,207.7 L424.8,203.9 L426.9,199.9 L429.0,195.6 L431.1,191.1 L433.2,186.2 L435.3,181.1 L437.4,175.6 L439.5,169.9 L441.6,163.8 L443.7,157.4 L445.8,150.7 L447.9,143.6 L450.0,136.2" fill="none" stroke="currentColor" stroke-width="2" class="acc"/>
<circle cx="43.3" cy="88.7" r="4" fill="currentColor"/>
<text x="57.3" y="74.7" font-size="16" text-anchor="middle" fill="currentColor">A</text>
<circle cx="117.2" cy="191.9" r="4" fill="currentColor"/>
<text x="117.2" y="213.9" font-size="16" text-anchor="middle" fill="currentColor">B</text>
<circle cx="229.9" cy="155.2" r="4" fill="currentColor"/>
<text x="229.9" y="141.2" font-size="16" text-anchor="middle" fill="currentColor">C</text>
<circle cx="382.9" cy="238.4" r="4" fill="currentColor"/>
<text x="382.9" y="260.4" font-size="16" text-anchor="middle" fill="currentColor">D</text>
<text x="403" y="50" font-size="14" fill="currentColor">L(θ)</text>
<text x="240.0" y="278" font-size="14" text-anchor="middle" fill="currentColor">θ</text>
</svg>
<figcaption>From A, SGD with momentum can reach D; plain SGD usually stops at B.</figcaption>
</figure>

Also, from $$A$$, GD slides down to $$B$$ and stops. Only with large noise or a large learning rate can it cross $$C$$ and reach $$D$$. With momentum, (10) is a mechanical system: starting at rest at $$A$$, potential energy turns into kinetic energy, the ball passes $$B$$ and climbs. If friction is small, it still has kinetic energy at $$C$$ and goes on to $$D$$. Energy conservation guarantees this, even without noise. Plain SGD needs a large learning rate and small batch (more noise) for a similar effect.

> Momentum gives a dynamical way to "jump over" poor local minima.

### Choosing $$\lambda$$ and $$\beta$$

Why not $$\lambda=0$$ or $$\beta=1$$? The term $$\lambda>0$$ is friction that dissipates energy. Without it, for any nonzero learning rate, momentum never stops at a minimum. Like a frictionless pendulum, it swings forever: at the lowest energy point the kinetic energy (speed) is largest. With friction, the pendulum stops at the lowest point. So **$$\lambda>0$$ is needed for convergence**, and (15) gives $$\beta<1$$. But too much friction stops the motion before the lowest point; to keep the speed-up we also want $$\beta>0$$.

From (15), with fixed $$\lambda$$ (fixed friction), lowering the learning rate $$\alpha$$ (that is, lowering $$\gamma$$) should raise $$\beta$$. From (16) we get approximately $$1-\lambda\sqrt\alpha=\beta$$. Solve for $$\lambda$$, plug in the new $$\alpha$$, and get the new $$\beta$$:

> With SGD + momentum, when you lower the learning rate, raise $$\beta$$ a little. When the learning rate goes from $$\alpha$$ to $$r\alpha$$, $$\beta$$ can go up to $$1-(1-\beta)\sqrt r$$.

### Nesterov momentum

Momentum solves (10) numerically with the explicit scheme (13)–(14). There are implicit schemes too, for example

$$
\begin{aligned}
\frac{\theta_{n+1}-\theta_n}{\gamma}&=\frac{\eta_{n+1}+\eta_n}{2},\\
\frac{\eta_{n+1}-\eta_{n-1}}{2\gamma}&=-\lambda\frac{\eta_n+\eta_{n-1}}{2}\\
&\quad-\nabla_\theta L\!\left(\frac{\theta_{n+1}+\theta_n}{2}\right).
\end{aligned}\qquad(17)
$$

Set

$$
\begin{gathered}
v_{n+1}=\frac{\gamma}{2}(\eta_{n+1}+\eta_n),\\
\beta=1-\lambda\gamma,\qquad \alpha=\gamma^2.
\end{gathered}\qquad(18)
$$

This gives

$$
\begin{aligned}
\theta_{n+1}&=\theta_n+v_{n+1},\\
v_{n+1}&=\beta v_n-\alpha\nabla_\theta L\!\left(\frac{\theta_{n+1}+\theta_n}{2}\right).
\end{aligned}\qquad(19)
$$

This is implicit: finding $$\theta_{n+1}$$ means solving a nonlinear system. Approximating $$\theta_{n+1}\approx\theta_n+\beta v_n$$:

$$
\begin{aligned}
\theta_{n+1}&=\theta_n+v_{n+1},\\
v_{n+1}&=\beta v_n-\alpha\nabla_\theta L\!\left(\theta_n+\tfrac{\beta}{2}v_n\right).
\end{aligned}\qquad(20)
$$

Replacing $$\beta/2$$ by $$\beta$$ gives standard Nesterov momentum. The author finds $$\beta/2$$ more reasonable: Nesterov wants the gradient at $$\theta_{n+1}$$ instead of $$\theta_n$$ to "look ahead", but that is biased; the midpoint $$(\theta_n+\theta_{n+1})/2$$ is more balanced.

By error analysis, both momentum and Nesterov are second-order methods with the same accuracy (up to a constant). But Nesterov is implicit, so its stability region is wider, and it usually works better.

**Implementation.** Frameworks like TensorFlow compute numeric gradients, so evaluating the gradient at a shifted point $$\theta_n+\beta v_n$$ is awkward. For standard Nesterov, set

$$\Theta_n=\theta_n+\beta v_n.$$

Then the update becomes

$$
\begin{aligned}
\Theta_{n+1}&=\Theta_n+\beta v_{n+1}-\alpha\nabla_\theta L(\Theta_n),\\
v_{n+1}&=\beta v_n-\alpha\nabla_\theta L(\Theta_n).
\end{aligned}
$$

This is how mainstream frameworks (e.g. Keras) implement Nesterov, with no variable swap. Near a minimum $$v$$ becomes small, so $$\Theta$$ and $$\theta$$ end up nearly equal; a small gap does not matter, since momentum is for speed and models are picked on the validation set.

### Kramers equation

With stochastic gradients, (10) becomes an equation with a random force:

$$\ddot\theta+\lambda\dot\theta=-\nabla_\theta L(\theta)+\sigma\xi.\qquad(21)$$

This is the **Kramers equation**, a core result of stochastic dynamics like the Langevin equation. For $$\lambda=0$$ the stationary solution can be written down, and it serves as a guide in general:

$$P(\theta,\eta)\sim\exp\left(-\frac{\eta^2/2+L(\theta)}{\sigma^2}\right),\qquad(22)$$

with $$\eta=\dot\theta$$. The marginal of $$\theta$$ is (9), so the SGD analysis above also holds for momentum and Nesterov.

### Summary

The post analyzes SGD through dynamics. It does not give exact answers to the opening questions, but offers heuristics.
