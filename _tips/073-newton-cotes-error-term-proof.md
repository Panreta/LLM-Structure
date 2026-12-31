---
title: "Newton-Cotes error term proof"
topic: "Numerical analysis"
order: 73
type: pdf
file: "assets/tips/073.pdf"
pages: 1
note: "Proves the closed Newton-Cotes error E(f)=h^{n+3}f^{(n+2)}(ξ)/(n+2)! ∫_0^n t^2(t-1)…(t-n)dt for even n by integrating the divided-difference remainder by parts and swapping the double integral."
---

### Claim

For $$f \in C^{n+2}[a,b]$$ and $$n$$ even, the error of the closed Newton–Cotes rule is

$$
E(f) = \frac{h^{n+3} f^{(n+2)}(\xi)}{(n+2)!}\int_0^n t^2 (t-1)\cdots(t-n)\,dt .
$$

### Proof

Write $$w_{n+1}(x) = (x-x_0)\cdots(x-x_n)$$. The error of interpolation gives

$$
E(f) = \int_a^b f[x, x_0, \dots, x_n]\, w_{n+1}(x)\,dx .
$$

Let $$W(x) \overset{\Delta}{=} \int_a^x w_{n+1}(s)\,ds$$. Integrate by parts:

$$
\begin{aligned}
E(f) &= f[x_0, \dots, x_n, x]\, W(x)\Big\rvert_a^b \\
&\quad - \int_a^b \frac{d}{dx}\Big(f[x, x_0, \dots, x_n]\Big)\, W(x)\,dx . \quad (1)
\end{aligned}
$$

The derivative of the divided difference: with $$\varphi(x) = f[x, x_0, \dots, x_n]$$,

$$
\frac{d\varphi}{dx} = \lim_{\tau\to 0}\frac{\varphi(x+\tau) - \varphi(x)}{\tau}
= f[x_0, \dots, x_n, x, x] = \frac{f^{(n+2)}(\xi_1)}{(n+2)!}
$$

for some $$\xi_1$$ in $$(x_0, x+\tau)$$. (The middle step in the notes passes through a point $$\xi \in (x, x+\tau)$$; it is hard to read.)

The boundary term vanishes:

- $$W(b) = \int_a^b w_{n+1}(s)\,ds = 0$$: after a shift, $$(s-x_0)\cdots(s-x_n)$$ becomes an odd function integrated over an interval symmetric about 0 (here $$n$$ is even).
- $$W(a) = \int_a^a w_{n+1}(s)\,ds = 0$$.

So (1) becomes

$$
-\int_a^b \frac{f^{(n+2)}(\xi_1)}{(n+2)!}\int_a^x w_{n+1}(s)\,ds\,dx .
$$

Swap the order of integration over the triangle $$a \le s \le x \le b$$:

$$
\int_a^b\!\!\int_a^x w_{n+1}(s)\,ds\,dx = \int_a^b\!\!\int_s^b w_{n+1}(s)\,dx\,ds .
$$

<figure class="tip-fig">
<svg viewBox="0 0 480 240" role="img" aria-label="Triangle a less than or equal to s less than or equal to x less than or equal to b under the line s equals x">
<line x1="70" y1="225" x2="330" y2="225" stroke="currentColor"/>
<line x1="70" y1="225" x2="70" y2="5" stroke="currentColor"/>
<text x="336" y="230" font-size="15" fill="currentColor">x</text>
<text x="76" y="14" font-size="15" fill="currentColor">s</text>
<line x1="70" y1="225" x2="290" y2="5" stroke="currentColor" stroke-dasharray="4 4"/>
<text x="292" y="22" font-size="15" fill="currentColor">s = x</text>
<polygon points="105,190 280,190 280,15" fill="currentColor" class="soft" stroke="currentColor"/>
<line x1="140" y1="190" x2="140" y2="155" stroke="currentColor" class="acc"/>
<line x1="175" y1="190" x2="175" y2="120" stroke="currentColor" class="acc"/>
<line x1="210" y1="190" x2="210" y2="85" stroke="currentColor" class="acc"/>
<line x1="245" y1="190" x2="245" y2="50" stroke="currentColor" class="acc"/>
<line x1="105" y1="190" x2="105" y2="225" stroke="currentColor" stroke-dasharray="3 3"/>
<line x1="280" y1="190" x2="280" y2="225" stroke="currentColor" stroke-dasharray="3 3"/>
<line x1="70" y1="190" x2="105" y2="190" stroke="currentColor" stroke-dasharray="3 3"/>
<text x="105" y="240" font-size="14" text-anchor="middle" fill="currentColor">a</text>
<text x="280" y="240" font-size="14" text-anchor="middle" fill="currentColor">b</text>
<text x="60" y="195" font-size="14" text-anchor="end" fill="currentColor">a</text>
<text x="350" y="120" font-size="14" fill="currentColor">a ≤ s ≤ x ≤ b</text>
</svg>
<figcaption>The region of the double integral: below the line s = x and above s = a, for x from a to b.</figcaption>
</figure>

The inner integral gives the factor $$(b - s) = (x_n - s)$$. So (1) is

$$
\begin{aligned}
&-\frac{f^{(n+2)}(\xi_1)}{(n+2)!}\int_a^b (s-x_0)\cdots(s-x_n)(x_n - s)\,ds \\
&\overset{\Delta}{=} -\frac{f^{(n+2)}(\xi_1)}{(n+2)!}\, I .
\end{aligned}
$$

Substitute $$s = x_0 + th$$ (so $$b = x_n$$ is $$t = n$$):

$$
\begin{aligned}
I &= \int_0^n th\cdots\big((t-n)h\big)\big[(n-t)h\big]\,h\,dt \\
&= -h^{n+3}\int_0^n t(t-1)\cdots(t-n+1)(t-n)^2\,dt \\
&= -h^{n+3}\int_0^n t^2(t-1)\cdots(t-n)\,dt .
\end{aligned}
$$

(The last step uses $$t \mapsto n - t$$ and $$n$$ even.) Therefore

$$
E(f) = \frac{h^{n+3} f^{(n+2)}(\xi_1)}{(n+2)!}\int_0^n t^2(t-1)\cdots(t-n)\,dt .
$$

*Note:* pulling $$f^{(n+2)}(\xi_1)$$ out of the integral is a mean value step; it needs $$W(x)$$ to keep one sign on $$[a,b]$$, which the notes do not state.
