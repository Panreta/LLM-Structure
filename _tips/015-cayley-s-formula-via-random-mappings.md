---
title: "Cayley's formula via random mappings"
topic: "Lectures"
order: 15
type: pdf
file: "assets/tips/015.pdf"
pages: 3
note: "Lecture slides on the Chapuy-Perarnau proof of Cayley's formula: build a random map step by step and show P(f is a rooted tree) = 1/n, link it to Burtin's lemma and the forest volume formula, and state the Markov chain tree theorem (π_v = sum over in-trees rooted at v of the product of transition probabilities is stationary; the slide misprints πP = π as πP = P)."
source: "Seminar slides on Chapuy and Perarnau (2023)"
---

These are three slides from a seminar talk on Cayley's formula and Markov chains.

### Talk summary

Cayley's formula has many "proofs from the Book". While studying synchronizing automata, Chapuy and Perarnau (2023) found what may be the shortest proof so far.

The talk starts from that proof. It then explains how the proof relates to a small lemma of the Russian mathematician Burtin [1], who died young, and to the forest volume formula [2].

It then shows that these results are all special cases of the Markov chain tree theorem [3], which lifts them to Markov chains. If time allows, it also briefly presents the Propp-Wilson and Aldous-Broder algorithms for sampling a spanning tree uniformly [4].

References on the slide:

1. Yuri D. Burtin (1980), "On a simple formula for random mappings and its applications", *J. Appl. Probab.* 17.2, 403-414.
2. Jim Pitman (2002), "Forest volume decompositions and Abel-Cayley-Hurwitz multinomial expansions", *J. Combin. Theory Ser. A* 98.1, 175-191.
3. F. T. Leighton and R. L. Rivest (1983), "The Markov chain tree theorem", MIT/LCS/TM-249.
4. Luis Fredes and Jean-François Marckert, a bijective proof of the Aldous-Broder theorem for general Markov chains, *Random Structures and Algorithms* 62.2, 430-449; Russell Lyons and Yuval Peres (2016), *Probability on Trees and Networks*, Cambridge University Press.

### Chapuy-Perarnau: counting trees with random numbers

Build a random map $$f$$ on the vertex set $$V$$ step by step:

- Pick a random starting point (here, 1) and follow $$f$$: $$1 \to 4 \to 6$$.
- As soon as a cycle forms, stop, and pick a new random starting point.
- Each run adds a new block of vertices: $$V_1$$, then $$V_2\setminus V_1$$, then $$V_3\setminus V_2$$, then $$V_4\setminus V_3$$.

<figure class="tip-fig">
<svg viewBox="0 0 480 300" role="img" aria-label="Random map built in runs: 1 to 4 to 6, then 2 to 8, then 3 to 7, then 5, with the vertex blocks V1, V2 minus V1, V3 minus V2, V4 minus V3">
<g font-size="16" fill="currentColor">
<text x="30" y="50">1</text><text x="120" y="50">4</text><text x="210" y="50">6</text>
<text x="30" y="120">2</text><text x="120" y="120">8</text>
<text x="30" y="190">3</text><text x="120" y="190">7</text>
<text x="120" y="260">5</text>
</g>
<g font-size="15" fill="currentColor">
<text x="350" y="50">V₁</text><text x="350" y="120">V₂ \ V₁</text>
<text x="350" y="190">V₃ \ V₂</text><text x="350" y="260">V₄ \ V₃</text>
</g>
<g stroke="currentColor" stroke-width="1.6" fill="none">
<line x1="44" y1="45" x2="110" y2="45"/><polyline points="102,40 110,45 102,50"/>
<line x1="134" y1="45" x2="200" y2="45"/><polyline points="192,40 200,45 192,50"/>
<line x1="44" y1="115" x2="110" y2="115"/><polyline points="102,110 110,115 102,120"/>
<line x1="125" y1="102" x2="125" y2="58"/><polyline points="120,66 125,58 130,66"/>
<line x1="44" y1="185" x2="110" y2="185"/><polyline points="102,180 110,185 102,190"/>
</g>
<g class="warm" stroke="currentColor" stroke-width="1.6" fill="none">
<path d="M 214 30 C 200 5, 140 5, 130 28"/><polyline points="128,19 130,28 137,22"/>
<path d="M 136 187 C 160 170, 165 205, 142 196"/>
<path d="M 135 256 C 200 245, 205 140, 140 120"/><polyline points="149,118 140,120 146,127"/>
</g>
<g stroke="currentColor" stroke-dasharray="4 4" opacity="0.5">
<line x1="20" y1="82" x2="460" y2="82"/><line x1="20" y1="152" x2="460" y2="152"/><line x1="20" y1="222" x2="460" y2="222"/>
</g>
</svg>
<figcaption>Each run follows f until it closes a cycle or hits an earlier block; the curved arrows close the runs.</figcaption>
</figure>

(The sketch on the slide is rough; the exact targets of 7 and 5 are hard to read.)

Given the blocks, the chance that $$f$$ is a tree is a telescoping product:

$$\begin{aligned}
&P\big(f \text{ is a tree} \mid V_1,V_2,V_3,V_4\big) \\
&= \frac{1}{\lvert V_1\rvert}\cdot\frac{\lvert V_1\rvert}{\lvert V_2\rvert}\cdot\frac{\lvert V_2\rvert}{\lvert V_3\rvert}\cdot\frac{\lvert V_3\rvert}{\lvert V_4\rvert} \\
&= \frac{1}{\lvert V_4\rvert} = \frac{1}{\lvert V\rvert}.
\end{aligned}$$

Averaging over the runs $$X_1,\dots,X_T$$:

$$\begin{aligned}
&P(f \text{ is a rooted tree}) \\
&= \sum P(f \text{ is a rooted tree} \mid X_1,\dots,X_T)\,P(X_1,\dots,X_T) \\
&= \frac{1}{\lvert V\rvert}.
\end{aligned}$$

### Markov chain tree theorem

**Theorem.** Give each in-tree $$f$$ the weight

$$\Phi_f \doteq \prod_{u\in V\setminus\{\text{root}\}} P\big(u, f(u)\big).$$

Let

$$\pi_v \doteq \sum_{f:\ \text{rooted trees at } v} \Phi_f.$$

Then $$\pi P = P$$.

*Note:* the conclusion should read $$\pi P = \pi$$ ($$\pi$$ is stationary). On the slide, $$\Phi_v$$ in the sum was also hand-corrected to $$\Phi_f$$.
