---
title: "Boltzmann entropy to Shannon entropy"
topic: "Machine learning"
order: 105
type: pdf
file: "assets/tips/105.pdf"
pages: 1
note: "Starting from S = k_B log W with W a multinomial count, Stirling's approximation turns it into S ≈ -sum p_k log p_k, linking Boltzmann and Shannon entropy."
---

### Boltzmann entropy

$$S = k_B \log W,$$

where $$W$$ is the number of microscopic arrangements (microstates) of the current state.

Example: a box with $$N$$ particles.

<figure class="tip-fig">
<svg viewBox="0 0 480 200" role="img" aria-label="Box A with particles crowded in the left part, box B with particles spread out">
<rect x="20" y="30" width="190" height="110" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="105" y1="30" x2="105" y2="140" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
<circle cx="40" cy="55" r="4" fill="currentColor"/>
<circle cx="75" cy="62" r="4" fill="currentColor"/>
<circle cx="90" cy="48" r="4" fill="currentColor"/>
<circle cx="45" cy="98" r="4" fill="currentColor"/>
<circle cx="70" cy="110" r="4" fill="currentColor"/>
<circle cx="92" cy="95" r="4" fill="currentColor"/>
<rect x="270" y="30" width="190" height="110" fill="none" stroke="currentColor" stroke-width="2"/>
<circle cx="295" cy="55" r="4" fill="currentColor"/>
<circle cx="380" cy="72" r="4" fill="currentColor"/>
<circle cx="430" cy="58" r="4" fill="currentColor"/>
<circle cx="330" cy="118" r="4" fill="currentColor"/>
<circle cx="405" cy="112" r="4" fill="currentColor"/>
<circle cx="345" cy="80" r="4" fill="currentColor"/>
<text x="108" y="166" font-size="16" fill="currentColor">A</text>
<text x="358" y="166" font-size="16" fill="currentColor">B</text>
<text x="160" y="192" font-size="15" class="acc" fill="currentColor">W_A &lt; W_B, so S_A &lt; S_B</text>
</svg>
<figcaption>A: particles confined to the left part. B: particles spread over the whole box, more arrangements, more chaos.</figcaption>
</figure>

The notes count the arrangements with binomial coefficients: $$W_A = C_N^{n}\cdot C_N^{N}$$ (with a side label "$$N$$ particles, left" [partly unreadable]) and $$W_B = C_N^{N_a}\cdot C_N^{N_b}\cdot C_N^{N - N_a}\cdot C_N^{N - N_b}$$ [indices partly unreadable].

$$W_A < W_B \;\Rightarrow\; S_A < S_B \;\to\; \text{more chaos}.$$

(Position and velocity can be regarded as information.)

### Shannon entropy

Shannon entropy measures how diverse the ways of combining the components are in the current state of the system. (Sketch: a box with particles clumped together versus a box with particles spread out.)

### Math deduction

Imagine space partitioned into $$m$$ cells holding $$N_1, \dots, N_m$$ particles ($$N_1 + \dots + N_m = N$$). Then

$$\begin{aligned}
W &= \binom{N}{N_1}\binom{N - N_1}{N_2}\cdots\binom{N - N_1 - \dots - N_{m-1}}{N_m} \\
&= \frac{N!}{N_1!\cdots N_m!}.
\end{aligned}$$

Stirling's approximation (margin):

$$\log N! \approx N\log N - N \approx \int_0^N \log x\,dx.$$

So

$$\begin{aligned}
S = k_B\log W &= k_B\Big(\log N! - \log\prod_{k=1}^m N_k!\Big) \\
&= k_B\Big(\log N! - \sum_{k=1}^m \log N_k!\Big) \\
&\approx k_B\Big[N\log N - N - \sum_{k=1}^m (N_k\log N_k - N_k)\Big] \\
&= k_B\Big(N\log N - \sum_{k=1}^m N_k\log N_k\Big).
\end{aligned}$$

Put $$p_k = N_k/N$$:

$$\begin{aligned}
S &\approx k_B\Big(N\log N - \sum_{k=1}^m Np_k\log(Np_k)\Big) \\
&= -k_B N\sum_{k=1}^m p_k\log p_k.
\end{aligned}$$

Choose $$k_B N = 1$$:

$$S \approx -\sum_{k=1}^m p_k\log p_k.$$

This is Shannon's formula. The last step uses $$\sum_k p_k = 1$$, so $$\sum_k Np_k\log N = N\log N$$ cancels.
