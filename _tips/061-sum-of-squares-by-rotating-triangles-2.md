---
title: "Sum of squares by rotating triangles"
topic: "Analysis tricks"
order: 61
type: pdf
file: "assets/tips/061.pdf"
pages: 1
note: "Writes 1^2+...+n^2 as a triangle of numbers (row k holds k copies of k), adds its two 120-degree rotations so every entry becomes 2n+1, giving 3S = (2n+1) n(n+1)/2 and S = n(n+1)(2n+1)/6."
---

### Question

$$1^2 + \dots + n^2 = \;?$$

### Idea

Write $$n = n + \dots + n$$ ($$n$$ times). So $$k^2$$ is $$k$$ copies of $$k$$. Stack them in a triangle: row $$k$$ holds $$k$$ copies of the number $$k$$. Call the sum of all entries $$S_0$$; it equals $$1^2 + \dots + n^2$$.

Now turn the triangle by a third of a full turn, both ways. Call the turned triangles $$S_{\pi/3}$$ and $$S_{-\pi/3}$$ (the labels used in the notes). Each has the same total, $$S_0$$.

In $$S_{\pi/3}$$ the top is $$n$$, one edge runs $$n-1, \dots, 1$$ down to the bottom corner, and the other edge is all $$n$$. $$S_{-\pi/3}$$ is its mirror image.

<figure class="tip-fig">
<svg viewBox="0 0 480 165" role="img" aria-label="Three number triangles for n equals 4 that add up to a triangle of nines"><circle cx="60" cy="36" r="10" fill="none" stroke="currentColor"/><text x="60" y="41" font-size="14" text-anchor="middle" fill="currentColor">1</text><circle cx="47" cy="62" r="10" fill="none" stroke="currentColor"/><text x="47" y="67" font-size="14" text-anchor="middle" fill="currentColor">2</text><circle cx="73" cy="62" r="10" fill="none" stroke="currentColor"/><text x="73" y="67" font-size="14" text-anchor="middle" fill="currentColor">2</text><circle cx="34" cy="88" r="10" fill="none" stroke="currentColor"/><text x="34" y="93" font-size="14" text-anchor="middle" fill="currentColor">3</text><circle cx="60" cy="88" r="10" fill="none" stroke="currentColor"/><text x="60" y="93" font-size="14" text-anchor="middle" fill="currentColor">3</text><circle cx="86" cy="88" r="10" fill="none" stroke="currentColor"/><text x="86" y="93" font-size="14" text-anchor="middle" fill="currentColor">3</text><circle cx="21" cy="114" r="10" fill="none" stroke="currentColor"/><text x="21" y="119" font-size="14" text-anchor="middle" fill="currentColor">4</text><circle cx="47" cy="114" r="10" fill="none" stroke="currentColor"/><text x="47" y="119" font-size="14" text-anchor="middle" fill="currentColor">4</text><circle cx="73" cy="114" r="10" fill="none" stroke="currentColor"/><text x="73" y="119" font-size="14" text-anchor="middle" fill="currentColor">4</text><circle cx="99" cy="114" r="10" fill="none" stroke="currentColor"/><text x="99" y="119" font-size="14" text-anchor="middle" fill="currentColor">4</text><text x="60" y="150" font-size="15" text-anchor="middle" fill="currentColor">S₀</text><circle cx="180" cy="36" r="10" fill="none" stroke="currentColor"/><text x="180" y="41" font-size="14" text-anchor="middle" fill="currentColor">4</text><circle cx="167" cy="62" r="10" fill="none" stroke="currentColor"/><text x="167" y="67" font-size="14" text-anchor="middle" fill="currentColor">3</text><circle cx="193" cy="62" r="10" fill="none" stroke="currentColor"/><text x="193" y="67" font-size="14" text-anchor="middle" fill="currentColor">4</text><circle cx="154" cy="88" r="10" fill="none" stroke="currentColor"/><text x="154" y="93" font-size="14" text-anchor="middle" fill="currentColor">2</text><circle cx="180" cy="88" r="10" fill="none" stroke="currentColor"/><text x="180" y="93" font-size="14" text-anchor="middle" fill="currentColor">3</text><circle cx="206" cy="88" r="10" fill="none" stroke="currentColor"/><text x="206" y="93" font-size="14" text-anchor="middle" fill="currentColor">4</text><circle cx="141" cy="114" r="10" fill="none" stroke="currentColor"/><text x="141" y="119" font-size="14" text-anchor="middle" fill="currentColor">1</text><circle cx="167" cy="114" r="10" fill="none" stroke="currentColor"/><text x="167" y="119" font-size="14" text-anchor="middle" fill="currentColor">2</text><circle cx="193" cy="114" r="10" fill="none" stroke="currentColor"/><text x="193" y="119" font-size="14" text-anchor="middle" fill="currentColor">3</text><circle cx="219" cy="114" r="10" fill="none" stroke="currentColor"/><text x="219" y="119" font-size="14" text-anchor="middle" fill="currentColor">4</text><text x="180" y="150" font-size="15" text-anchor="middle" fill="currentColor">S(π/3)</text><circle cx="300" cy="36" r="10" fill="none" stroke="currentColor"/><text x="300" y="41" font-size="14" text-anchor="middle" fill="currentColor">4</text><circle cx="287" cy="62" r="10" fill="none" stroke="currentColor"/><text x="287" y="67" font-size="14" text-anchor="middle" fill="currentColor">4</text><circle cx="313" cy="62" r="10" fill="none" stroke="currentColor"/><text x="313" y="67" font-size="14" text-anchor="middle" fill="currentColor">3</text><circle cx="274" cy="88" r="10" fill="none" stroke="currentColor"/><text x="274" y="93" font-size="14" text-anchor="middle" fill="currentColor">4</text><circle cx="300" cy="88" r="10" fill="none" stroke="currentColor"/><text x="300" y="93" font-size="14" text-anchor="middle" fill="currentColor">3</text><circle cx="326" cy="88" r="10" fill="none" stroke="currentColor"/><text x="326" y="93" font-size="14" text-anchor="middle" fill="currentColor">2</text><circle cx="261" cy="114" r="10" fill="none" stroke="currentColor"/><text x="261" y="119" font-size="14" text-anchor="middle" fill="currentColor">4</text><circle cx="287" cy="114" r="10" fill="none" stroke="currentColor"/><text x="287" y="119" font-size="14" text-anchor="middle" fill="currentColor">3</text><circle cx="313" cy="114" r="10" fill="none" stroke="currentColor"/><text x="313" y="119" font-size="14" text-anchor="middle" fill="currentColor">2</text><circle cx="339" cy="114" r="10" fill="none" stroke="currentColor"/><text x="339" y="119" font-size="14" text-anchor="middle" fill="currentColor">1</text><text x="300" y="150" font-size="15" text-anchor="middle" fill="currentColor">S(−π/3)</text><circle cx="420" cy="36" r="10" fill="none" stroke="currentColor" class="acc"/><text x="420" y="41" font-size="14" text-anchor="middle" fill="currentColor">9</text><circle cx="407" cy="62" r="10" fill="none" stroke="currentColor" class="acc"/><text x="407" y="67" font-size="14" text-anchor="middle" fill="currentColor">9</text><circle cx="433" cy="62" r="10" fill="none" stroke="currentColor" class="acc"/><text x="433" y="67" font-size="14" text-anchor="middle" fill="currentColor">9</text><circle cx="394" cy="88" r="10" fill="none" stroke="currentColor" class="acc"/><text x="394" y="93" font-size="14" text-anchor="middle" fill="currentColor">9</text><circle cx="420" cy="88" r="10" fill="none" stroke="currentColor" class="acc"/><text x="420" y="93" font-size="14" text-anchor="middle" fill="currentColor">9</text><circle cx="446" cy="88" r="10" fill="none" stroke="currentColor" class="acc"/><text x="446" y="93" font-size="14" text-anchor="middle" fill="currentColor">9</text><circle cx="381" cy="114" r="10" fill="none" stroke="currentColor" class="acc"/><text x="381" y="119" font-size="14" text-anchor="middle" fill="currentColor">9</text><circle cx="407" cy="114" r="10" fill="none" stroke="currentColor" class="acc"/><text x="407" y="119" font-size="14" text-anchor="middle" fill="currentColor">9</text><circle cx="433" cy="114" r="10" fill="none" stroke="currentColor" class="acc"/><text x="433" y="119" font-size="14" text-anchor="middle" fill="currentColor">9</text><circle cx="459" cy="114" r="10" fill="none" stroke="currentColor" class="acc"/><text x="459" y="119" font-size="14" text-anchor="middle" fill="currentColor">9</text><text x="420" y="150" font-size="15" text-anchor="middle" fill="currentColor">sum</text><text x="120" y="80" font-size="18" text-anchor="middle" fill="currentColor">+</text><text x="240" y="80" font-size="18" text-anchor="middle" fill="currentColor">+</text><text x="360" y="80" font-size="18" text-anchor="middle" fill="currentColor">=</text></svg>
<figcaption>The case n = 4: the triangle and its two turns add entry by entry to a triangle where every entry is 2n + 1 = 9.</figcaption>
</figure>

### The key fact

One can show

$$
3S_0 = S_0 + S_{\pi/3} + S_{-\pi/3} ,
$$

and in the sum triangle every entry is $$2n+1$$. There are $$\frac{n(n+1)}{2}$$ entries, so

$$
3S_0 = \frac{n(n+1)(2n+1)}{2}
\;\Longrightarrow\;
S_0 = \frac{n(n+1)(2n+1)}{6} .
$$

### Why every entry is 2n + 1

Label positions by two indices. Row 1 is position $$(0,0)$$; row 2 is $$(1,0), (0,1)$$; row 3 is $$(2,0), (1,1), (0,2)$$; and so on.

Want to show: at every position $$(i,j)$$,

$$
\left(S_0 + S_{\pi/3} + S_{-\pi/3}\right)_{i,j} = 2n+1 .
$$

The entries are

$$
S_0^{(i,j)} = i+j+1, \quad S_{\pi/3}^{(i,j)} = n-i, \quad S_{-\pi/3}^{(i,j)} = n-j ,
$$

so

$$
S_0^{(i,j)} + S_{\pi/3}^{(i,j)} + S_{-\pi/3}^{(i,j)} = 2n+1 .
$$

The notes end with: "2-degree freedom means only this triangle can deal with $$n \to +\infty$$."
