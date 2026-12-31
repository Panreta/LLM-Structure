---
title: "Every rational is three rational cubes"
topic: "Analysis tricks"
order: 54
type: pdf
file: "assets/tips/054.pdf"
pages: 1
note: "Uses f^3+g^3 = (f+g)(f+wg)(f+w^2 g) with w a cube root of unity and the choice u = w - x to build an identity showing every rational a is a sum of three rational cubes, a = ((a-3^3)/3^2)^3 + ... (Ryley's theorem)."
---

Goal: every rational number is a sum of three rational cubes (Ryley's theorem).

### Factor a sum of cubes

$$x^3+1=(x+1)(x+\omega)(x+\omega^2),\qquad \omega=e^{\frac{2\pi}{3}i}=-\frac12+\frac{\sqrt3}{2}i.$$

<figure class="tip-fig">
<svg viewBox="0 0 480 220" role="img" aria-label="Unit circle with the three cube roots of unity 1, ω, ω² at 120 degree spacing">
<line x1="130" y1="110" x2="360" y2="110" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4"/>
<line x1="240" y1="10" x2="240" y2="210" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4"/>
<circle cx="240" cy="110" r="80" fill="none" stroke="currentColor" stroke-width="2"/>
<g class="acc" stroke-width="2.5" fill="none">
<line x1="240" y1="110" x2="320" y2="110"/>
<line x1="240" y1="110" x2="200" y2="40.7"/>
<line x1="240" y1="110" x2="200" y2="179.3"/>
</g>
<circle cx="320" cy="110" r="4.5" fill="currentColor"/>
<circle cx="200" cy="40.7" r="4.5" fill="currentColor"/>
<circle cx="200" cy="179.3" r="4.5" fill="currentColor"/>
<text x="328" y="104" font-size="15" fill="currentColor">1</text>
<text x="160" y="36" font-size="15" fill="currentColor">ω</text>
<text x="158" y="196" font-size="15" fill="currentColor">ω² = ω̄</text>
<text x="252" y="94" font-size="14" fill="currentColor">120°</text>
</svg>
<figcaption>The cube roots of unity 1, ω, ω² split the unit circle into three equal parts; ω² is the conjugate of ω.</figcaption>
</figure>

So, for $$f,g\in\mathbb Q$$,

$$\begin{aligned}
f^3+g^3&=(f+g)(f+\omega g)(f+\omega^2g)\\
&=(f+g)(f+\omega g)\,\overline{(f+\omega g)}.
\end{aligned}$$

**Claim.** There are $$h,q,x$$ such that

$$\begin{cases}f+g=q^3+kx\\(f+\omega g)(f+\omega^2g)=f^2-fg+g^2=h^3\end{cases}\qquad(1)$$

By (1), $$f^3+g^3=(q^3+kx)h^3$$, so

$$\frac{f^3}{h^3}+\frac{g^3}{h^3}+(-q)^3=kx.$$

### Remark: how to choose them

1. Set $$u^3=f+\omega g$$ and $$\bar u^3=f+\omega^2g$$. Then $$h=u\bar u\in\mathbb R$$.
2. Then
$$\begin{aligned}
-\big(\omega u^3+\overline{\omega u^3}\big)&=-\big(\omega f+\omega^2g+\omega^2f+\omega g\big)\\
&=-(\omega+\bar\omega)(f+g)=f+g.
\end{aligned}$$

Want to find: $$-\big(\omega u^3+\overline{\omega u^3}\big)=q^3+kx$$.

Set $$u=\omega-x$$. Then

$$u^3=1-3\omega^2x+3\omega x^2-x^3,$$

$$-\big(\omega u^3+\overline{\omega u^3}\big)=(1-x)^3+9x,$$

so $$q=1-x$$ and $$k=9$$. Then

$$x=\frac{f^3}{9h^3}+\frac{g^3}{9h^3}+\frac{(x-1)^3}{9},$$

with

$$\begin{aligned}
f&=\frac{u^3+\bar u^3}{2}=\frac{(\omega-x)^3+(\bar\omega-x)^3}{2},\\
g&=\frac{u^3-\bar u^3}{2\omega}=\frac{(\omega-x)^3-(\bar\omega-x)^3}{2\omega},\\
h^3&=(\omega-x)(\bar\omega-x).
\end{aligned}$$

*Note:* these three lines have slips. Solving $$f+\omega g=u^3$$, $$f+\omega^2g=\bar u^3$$ gives $$g=\frac{u^3-\bar u^3}{\omega-\omega^2}=3x(x+1)$$ and $$f=u^3-\omega g=1+3x-x^3$$, and $$h=u\bar u=(\omega-x)(\bar\omega-x)=x^2+x+1$$ (not $$h^3$$). With these values the identity for $$x$$ above is correct.

### Theorem

For every $$a\in\mathbb Q$$ (put $$a=9x$$):

$$\begin{aligned}
a&=\Big(\frac{a-3^2}{3^2}\Big)^3+\Big(\frac{-a^3+3^5a+3^6}{3^2a^2+3^4a+3^6}\Big)^3\\
&\quad+\Big(\frac{3^5a+3^3a^2}{3^2a^2+3^4a+3^6}\Big)^3.
\end{aligned}$$

(Some exponents in the last numerator are hard to read in the original; the version above is the one that makes the identity true, checked by expanding.)
