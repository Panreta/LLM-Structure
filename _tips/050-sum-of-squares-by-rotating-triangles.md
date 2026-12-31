---
title: "Sum of squares by rotating triangles"
topic: "Analysis tricks"
order: 50
type: image
file: "assets/tips/050.jpg"
note: "Writes 1^2+...+n^2 as a triangle of numbers (row k holds k copies of k), adds its two 120-degree rotations so every entry becomes 2n+1, giving 3S = (2n+1) n(n+1)/2 and S = n(n+1)(2n+1)/6."
---

Question: $$1^2+\cdots+n^2=\ ?$$

Write each square as a sum, $$n^2=\underbrace{n+\cdots+n}_{n\text{ times}}$$. Then $$1^2+\cdots+n^2$$ is the sum of a triangle of numbers: row $$k$$ holds $$k$$ copies of $$k$$ (one $$1$$ at the top, two $$2$$s, three $$3$$s, …, $$n$$ copies of $$n$$ at the bottom). Call this triangle $$S_0$$.

Rotate the triangle by $$\frac\pi3$$ and by $$-\frac\pi3$$ to get $$S_{\pi/3}$$ and $$S_{-\pi/3}$$. In each rotation the $$n$$ copies of $$n$$ lie along a side, and the single $$1$$ sits at a corner.

One can show

$$3S_0=S_0+S_{\pi/3}+S_{-\pi/3},$$

and in the sum every entry equals $$2n+1$$. There are $$1+2+\cdots+n=\frac{n(n+1)}2$$ entries, so

$$3S_0=\frac{n(n+1)(2n+1)}{2}\ \Rightarrow\ S_0=\frac{n(n+1)(2n+1)}{6}.$$

<figure class="tip-fig">
<svg viewBox="0 0 480 320" role="img" aria-label="For n = 4: the triangle with k copies of k in row k, its two rotations, and their sum where every entry is 9">
<text x="80" y="28" font-size="15" fill="currentColor" text-anchor="middle">S₀</text>
<circle cx="80" cy="50" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="80" y="55" font-size="14" fill="currentColor" text-anchor="middle">1</text>
<circle cx="65" cy="77" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="65" y="82" font-size="14" fill="currentColor" text-anchor="middle">2</text>
<circle cx="95" cy="77" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="95" y="82" font-size="14" fill="currentColor" text-anchor="middle">2</text>
<circle cx="50" cy="104" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="50" y="109" font-size="14" fill="currentColor" text-anchor="middle">3</text>
<circle cx="80" cy="104" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="80" y="109" font-size="14" fill="currentColor" text-anchor="middle">3</text>
<circle cx="110" cy="104" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="110" y="109" font-size="14" fill="currentColor" text-anchor="middle">3</text>
<circle cx="35" cy="131" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="35" y="136" font-size="14" fill="currentColor" text-anchor="middle">4</text>
<circle cx="65" cy="131" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="65" y="136" font-size="14" fill="currentColor" text-anchor="middle">4</text>
<circle cx="95" cy="131" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="95" y="136" font-size="14" fill="currentColor" text-anchor="middle">4</text>
<circle cx="125" cy="131" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="125" y="136" font-size="14" fill="currentColor" text-anchor="middle">4</text>
<text x="240" y="28" font-size="15" fill="currentColor" text-anchor="middle">S<tspan font-size='11' dy='4'>π/3</tspan></text>
<circle cx="240" cy="50" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="240" y="55" font-size="14" fill="currentColor" text-anchor="middle">4</text>
<circle cx="225" cy="77" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="225" y="82" font-size="14" fill="currentColor" text-anchor="middle">4</text>
<circle cx="255" cy="77" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="255" y="82" font-size="14" fill="currentColor" text-anchor="middle">3</text>
<circle cx="210" cy="104" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="210" y="109" font-size="14" fill="currentColor" text-anchor="middle">4</text>
<circle cx="240" cy="104" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="240" y="109" font-size="14" fill="currentColor" text-anchor="middle">3</text>
<circle cx="270" cy="104" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="270" y="109" font-size="14" fill="currentColor" text-anchor="middle">2</text>
<circle cx="195" cy="131" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="195" y="136" font-size="14" fill="currentColor" text-anchor="middle">4</text>
<circle cx="225" cy="131" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="225" y="136" font-size="14" fill="currentColor" text-anchor="middle">3</text>
<circle cx="255" cy="131" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="255" y="136" font-size="14" fill="currentColor" text-anchor="middle">2</text>
<circle cx="285" cy="131" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="285" y="136" font-size="14" fill="currentColor" text-anchor="middle">1</text>
<text x="400" y="28" font-size="15" fill="currentColor" text-anchor="middle">S<tspan font-size='11' dy='4'>−π/3</tspan></text>
<circle cx="400" cy="50" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="400" y="55" font-size="14" fill="currentColor" text-anchor="middle">4</text>
<circle cx="385" cy="77" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="385" y="82" font-size="14" fill="currentColor" text-anchor="middle">3</text>
<circle cx="415" cy="77" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="415" y="82" font-size="14" fill="currentColor" text-anchor="middle">4</text>
<circle cx="370" cy="104" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="370" y="109" font-size="14" fill="currentColor" text-anchor="middle">2</text>
<circle cx="400" cy="104" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="400" y="109" font-size="14" fill="currentColor" text-anchor="middle">3</text>
<circle cx="430" cy="104" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="430" y="109" font-size="14" fill="currentColor" text-anchor="middle">4</text>
<circle cx="355" cy="131" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="355" y="136" font-size="14" fill="currentColor" text-anchor="middle">1</text>
<circle cx="385" cy="131" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="385" y="136" font-size="14" fill="currentColor" text-anchor="middle">2</text>
<circle cx="415" cy="131" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="415" y="136" font-size="14" fill="currentColor" text-anchor="middle">3</text>
<circle cx="445" cy="131" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="445" y="136" font-size="14" fill="currentColor" text-anchor="middle">4</text>
<text x="240" y="193" font-size="15" fill="currentColor" text-anchor="middle">sum: every entry is 2n + 1 = 9</text>
<circle class="acc" cx="240" cy="215" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="240" y="220" font-size="14" fill="currentColor" text-anchor="middle">9</text>
<circle class="acc" cx="225" cy="242" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="225" y="247" font-size="14" fill="currentColor" text-anchor="middle">9</text>
<circle class="acc" cx="255" cy="242" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="255" y="247" font-size="14" fill="currentColor" text-anchor="middle">9</text>
<circle class="acc" cx="210" cy="269" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="210" y="274" font-size="14" fill="currentColor" text-anchor="middle">9</text>
<circle class="acc" cx="240" cy="269" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="240" y="274" font-size="14" fill="currentColor" text-anchor="middle">9</text>
<circle class="acc" cx="270" cy="269" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="270" y="274" font-size="14" fill="currentColor" text-anchor="middle">9</text>
<circle class="acc" cx="195" cy="296" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="195" y="301" font-size="14" fill="currentColor" text-anchor="middle">9</text>
<circle class="acc" cx="225" cy="296" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="225" y="301" font-size="14" fill="currentColor" text-anchor="middle">9</text>
<circle class="acc" cx="255" cy="296" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="255" y="301" font-size="14" fill="currentColor" text-anchor="middle">9</text>
<circle class="acc" cx="285" cy="296" r="12" fill="none" stroke="currentColor" stroke-width="1.3"/>
<text x="285" y="301" font-size="14" fill="currentColor" text-anchor="middle">9</text>
<text x="160" y="100" font-size="20" fill="currentColor" text-anchor="middle">+</text>
<text x="320" y="100" font-size="20" fill="currentColor" text-anchor="middle">+</text>
</svg>
<figcaption>n = 4: adding the triangle to its two rotations puts 2n + 1 = 9 in all 10 places, so 3S = 9 · 10 and S = 30.</figcaption>
</figure>

### Why every entry is $$2n+1$$

Label the entries by two indices: row 1 is $$S^{(0,0)}$$; row 2 is $$S^{(1,0)},S^{(0,1)}$$; row 3 is $$S^{(2,0)},S^{(1,1)},S^{(0,2)}$$; and so on (row $$k$$ has $$i+j=k-1$$).

Want to show:

$$\big(S_0+S_{\pi/3}+S_{-\pi/3}\big)^{(i,j)}=2n+1.$$

At position $$(i,j)$$:

$$S_0^{(i,j)}=i+j+1,\qquad S_{\pi/3}^{(i,j)}=n-i,\qquad S_{-\pi/3}^{(i,j)}=n-j,$$

so

$$S_0^{(i,j)}+S_{\pi/3}^{(i,j)}+S_{-\pi/3}^{(i,j)}=2n+1.$$

The two indices (two degrees of freedom) are what make this triangle work for every $$n$$, all the way to $$n\to+\infty$$.
