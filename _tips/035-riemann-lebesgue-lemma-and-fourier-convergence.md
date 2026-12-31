---
title: "Riemann-Lebesgue lemma and Fourier convergence"
topic: "Analysis tricks"
order: 35
type: pdf
file: "assets/tips/035.pdf"
pages: 1
note: "Proves the Riemann-Lebesgue lemma by the shift x -> x+pi/s, then states Dini's test and the Dirichlet-Jordan test and shows S_n f(x) -> (f(x+)+f(x-))/2 using the Dirichlet kernel D_n(x) = sin((n+1/2)x)/sin(x/2)."
---

### Riemann–Lebesgue lemma

Let $$f\in\mathcal L^1(\mathbb R^n)$$, i.e. $$f:\mathbb R^n\to\mathbb C$$ is measurable and

$$\lVert f\rVert_{\mathcal L^1}=\int_{\mathbb R^n}\lvert f(x)\rvert\,dx<+\infty.$$

Define

$$\hat f=\mathcal F(f)=\int_{\mathbb R^n} f(x)\,e^{-ixs}\,dx.$$

Claim: $$\lvert\hat f(s)\rvert\to 0$$ as $$s\to+\infty$$.

**Proof** ($$n=1$$). For $$s\ne 0$$, use $$x\mapsto x+\frac{\pi}{s}$$:

$$\begin{aligned}
\hat f(s)&=\int_{\mathbb R} f(x)\,e^{ixs}\,dx\\
&=\int_{\mathbb R} f\big(x+\tfrac{\pi}{s}\big)\,e^{-ixs}e^{-i\pi}\,dx\\
&=-\int_{\mathbb R} f\big(x+\tfrac{\pi}{s}\big)\,e^{-ixs}\,dx.
\end{aligned}$$

*Note:* the first line uses $$e^{ixs}$$ (and the shifted line mixes signs) while the definition uses $$e^{-ixs}$$; the argument works the same with either sign kept consistent.

Averaging the two forms,

$$\lvert\hat f(s)\rvert\le\frac12\int_{\mathbb R}\big\lvert f(x)-f\big(x+\tfrac{\pi}{s}\big)\big\rvert\,dx,$$

and as $$s\to\infty$$ the right side goes to $$0$$ (by the dominated convergence theorem). So $$\lvert\hat f(s)\rvert\to 0$$. $$\square$$

**Intuition.** As $$s$$ grows, $$\sin(sx)$$ has a large frequency. On each short interval holding one wave, $$f(x)$$ is nearly constant, and $$\int f(x)\sin(sx)\,dx$$ over that wave is close to $$0$$.

<figure class="tip-fig">
<svg viewBox="0 0 480 190" role="img" aria-label="A fast-oscillating sine wave multiplied by a slowly varying function f">
<line x1="30" y1="95" x2="455" y2="95" stroke="currentColor" stroke-width="1"/>
<polyline points="40,95.0 42,75.9 44,60.2 46,51.0 48,50.2 50,57.8 52,72.7 54,92.1 56,112.2 58,129.3 60,140.0 62,142.2 64,135.4 66,120.8 68,101.1 70,80.0 72,61.6 74,49.4 76,45.8 78,51.6 80,65.7 82,85.6 84,107.5 86,127.2 88,141.0 90,146.0 92,141.4 94,127.8 96,107.9 98,85.3 100,64.4 102,49.1 104,42.5 106,45.9 108,58.7 110,78.6 112,101.7 114,123.7 116,140.4 118,148.6 120,146.5 122,134.6 124,115.1 126,91.6 128,68.5 130,50.4 132,40.7 134,41.3 136,52.1 138,71.3 140,95.0 142,118.9 144,138.3 146,149.6 148,150.5 150,140.9 152,122.4 154,98.6 156,74.0 158,53.3 160,40.4 162,38.0 164,46.4 166,64.1 168,87.8 170,112.9 172,134.7 174,149.1 176,153.1 178,146.1 180,129.3 182,106.0 184,80.4 186,57.6 188,41.8 190,36.2 192,41.7 194,57.4 196,80.3 198,106.1 200,129.8 202,146.9 204,154.1 206,150.1 208,135.6 210,113.3 212,87.6 214,63.2 216,44.8 218,36.0 220,38.4 222,51.6 224,73.1 226,98.7 228,123.7 230,143.1 232,153.4 234,152.6 236,140.8 238,120.3 240,95.0 242,69.7 244,49.3 246,37.5 248,36.8 250,47.1 252,66.5 254,91.3 256,116.8 258,138.0 260,151.1 262,153.5 264,144.7 266,126.5 268,102.4 270,76.9 272,54.9 274,40.6 276,36.7 278,43.9 280,60.8 282,84.1 284,109.4 286,131.9 288,147.3 290,152.6 292,147.1 294,131.6 296,109.2 298,84.3 300,61.5 302,45.2 304,38.4 306,42.4 308,56.4 310,77.6 312,102.0 314,125.0 316,142.1 318,150.2 320,147.8 322,135.3 324,115.3 326,91.5 328,68.6 330,50.8 332,41.5 334,42.5 336,53.3 338,72.1 340,95.0 342,117.8 344,136.0 346,146.4 348,146.9 350,137.6 352,120.3 354,98.3 356,75.9 358,57.3 360,46.0 362,44.1 364,51.9 366,67.7 368,88.7 370,110.6 372,129.3 374,141.4 376,144.6 378,138.3 380,123.9 382,104.2 384,82.9 386,64.1 388,51.4 390,47.1 392,51.9 394,64.8 396,83.3 398,103.8 400,122.4 402,135.6 404,140.9 406,137.5 408,126.1 410,109.0 412,89.4 414,71.1 416,57.6 418,51.3 420,53.4 422,63.3 424,79.1 426,97.7 428,115.5 430,129.3 432,136.3 434,135.4 436,126.9 438,112.5 440,95.0" fill="none" stroke="currentColor" stroke-width="1.5"/>
<polyline class="acc" points="40,50.5 42,50.2 44,49.9 46,49.6 48,49.3 50,49.1 52,48.8 54,48.5 56,48.3 58,48.0 60,47.7 62,47.5 64,47.2 66,46.9 68,46.7 70,46.4 72,46.2 74,45.9 76,45.7 78,45.4 80,45.2 82,44.9 84,44.7 86,44.5 88,44.2 90,44.0 92,43.8 94,43.5 96,43.3 98,43.1 100,42.9 102,42.6 104,42.4 106,42.2 108,42.0 110,41.8 112,41.6 114,41.4 116,41.2 118,41.0 120,40.8 122,40.6 124,40.4 126,40.3 128,40.1 130,39.9 132,39.7 134,39.6 136,39.4 138,39.2 140,39.1 142,38.9 144,38.7 146,38.6 148,38.5 150,38.3 152,38.2 154,38.0 156,37.9 158,37.8 160,37.6 162,37.5 164,37.4 166,37.3 168,37.2 170,37.1 172,37.0 174,36.8 176,36.7 178,36.7 180,36.6 182,36.5 184,36.4 186,36.3 188,36.2 190,36.2 192,36.1 194,36.0 196,36.0 198,35.9 200,35.9 202,35.8 204,35.8 206,35.7 208,35.7 210,35.6 212,35.6 214,35.6 216,35.6 218,35.5 220,35.5 222,35.5 224,35.5 226,35.5 228,35.5 230,35.5 232,35.5 234,35.5 236,35.5 238,35.6 240,35.6 242,35.6 244,35.6 246,35.7 248,35.7 250,35.7 252,35.8 254,35.8 256,35.9 258,35.9 260,36.0 262,36.1 264,36.1 266,36.2 268,36.3 270,36.4 272,36.4 274,36.5 276,36.6 278,36.7 280,36.8 282,36.9 284,37.0 286,37.1 288,37.2 290,37.4 292,37.5 294,37.6 296,37.7 298,37.9 300,38.0 302,38.1 304,38.3 306,38.4 308,38.5 310,38.7 312,38.9 314,39.0 316,39.2 318,39.3 320,39.5 322,39.7 324,39.8 326,40.0 328,40.2 330,40.4 332,40.6 334,40.7 336,40.9 338,41.1 340,41.3 342,41.5 344,41.7 346,41.9 348,42.1 350,42.4 352,42.6 354,42.8 356,43.0 358,43.2 360,43.5 362,43.7 364,43.9 366,44.1 368,44.4 370,44.6 372,44.9 374,45.1 376,45.3 378,45.6 380,45.8 382,46.1 384,46.3 386,46.6 388,46.8 390,47.1 392,47.4 394,47.6 396,47.9 398,48.2 400,48.4 402,48.7 404,49.0 406,49.3 408,49.5 410,49.8 412,50.1 414,50.4 416,50.6 418,50.9 420,51.2 422,51.5 424,51.8 426,52.1 428,52.4 430,52.7 432,53.0 434,53.3 436,53.5 438,53.8 440,54.1" fill="none" stroke-width="2" stroke-dasharray="5 4"/>
<text x="44" y="20" font-size="14" class="acc">f(x), nearly constant on each wave</text>
<text x="44" y="182" font-size="14" fill="currentColor">f(x) sin(sx), s large: + and − lobes cancel</text>
</svg>
<figcaption>When s is large, f is almost constant over each period of sin(sx), so the integral of f(x) sin(sx) nearly cancels.</figcaption>
</figure>

### Dini's test

Set

$$T_n(x)=\frac1\pi\int_0^\pi\frac{\sin\big(n+\frac12\big)u}{2\sin\frac u2}\,\big[f(x+u)+f(x-u)\big]\,du.$$

Dini: if there is $$\delta\in(0,\pi)$$ such that $$\frac{\varphi(u)}{u}$$ is absolutely integrable on $$[0,\delta]$$, then $$\lim_{n\to\infty}T_n(x)=S$$.

*Note:* the original does not define $$\varphi$$; the usual choice is $$\varphi(u)=f(x+u)+f(x-u)-2S$$.

### Dirichlet–Jordan test

Let $$f$$ be periodic and of bounded variation on a period; set $$T=2\pi$$. Assume

1. $$f(x_0^+)$$ and $$f(x_0^-)$$ exist;
2. there is $$a>0$$ such that both integrals below converge:

$$\int_0^a\frac{\lvert f(x_0+t)-f(x_0^+)\rvert}{t}\,dt,\qquad
\int_0^a\frac{\lvert f(x_0-t)-f(x_0^-)\rvert}{t}\,dt.$$

Then

$$\lim_{n\to\infty}S_nf(x_0)=\frac12\big(f(x_0^+)+f(x_0^-)\big).$$

**Why.** The Dirichlet kernel is

$$D_n(x)=\sum_{k=-n}^{n}e^{ikx}=\frac{\sin\big((n+\frac12)x\big)}{\sin\frac x2},$$

and

$$S_n(f)(x)=\frac1{2\pi}\int_{-\pi}^{\pi}f(t)\,D_n(x-t)\,dt.$$

Let $$\tilde f(x)=\frac{f(x^+)+f(x^-)}{2}$$. By the convolution property,

$$\begin{aligned}
&\lvert S_n(f)(x)-\tilde f(x)\rvert\\
&=\Big\lvert\frac1{2\pi}\int_{-\pi}^{\pi}D_n(t)f(x-t)\,dt-\tilde f(x)\Big\rvert.
\end{aligned}$$

Since $$\frac1{2\pi}\int_{-\pi}^{\pi}D_n(t)\,dt=1$$, we get

$$\frac12=\frac1{2\pi}\int_0^\pi\frac{\sin\big[(n+\frac12)t\big]}{\sin\frac t2}\,dt.$$

Therefore

$$\begin{aligned}
&\lvert S_n(f)(x)-\tilde f(x)\rvert\\
&=\frac1{2\pi}\int_0^\pi\sin\big[(n+\tfrac12)t\big]\cdot g_x(t)\,dt,\\
&g_x(t)=\frac{f(x+t)+f(x-t)-f(x^+)-f(x^-)}{\sin\frac t2}.
\end{aligned}$$

*Note:* the right side should carry absolute value bars to match the left side.

By the Riemann–Lebesgue lemma, letting $$n\to\infty$$ gives $$\lim_{n\to\infty}S_n(f)(x)=\tilde f(x)$$.

Note also

$$\lvert f*D_n-f\rvert=\Big\lvert\int_{\mathbb R}\big(f(x-y)-f(x)\big)D_n(y)\,dy\Big\rvert\to 0.$$
