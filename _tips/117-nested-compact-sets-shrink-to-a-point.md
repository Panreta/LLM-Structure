---
title: "Nested compact sets shrink to a point"
topic: "Topology"
order: 117
type: image
file: "assets/tips/117.jpg"
note: "Proposition: a decreasing sequence of nonempty compact sets in C with diameters tending to 0 has exactly one common point, proved via a Cauchy sequence."
source: "Stein & Shakarchi, Complex Analysis (Princeton Lectures in Analysis), Proposition 1.4"
---

*From a complex analysis textbook (Stein and Shakarchi, Complex Analysis, Chapter 1). The result is used later in the proof of Goursat's theorem.*

**Proposition 1.4.** Let $$\Omega_1 \supset \Omega_2 \supset \cdots \supset \Omega_n \supset \cdots$$ be non-empty compact sets in $$\mathbb{C}$$ with

$$\operatorname{diam}(\Omega_n) \to 0 \quad \text{as } n \to \infty.$$

Then there is a unique point $$w \in \mathbb{C}$$ with $$w \in \Omega_n$$ for all $$n$$.

**Proof (in brief).**

1. Pick a point $$z_n \in \Omega_n$$ for each $$n$$.
2. For $$m > n$$ both $$z_m$$ and $$z_n$$ lie in $$\Omega_n$$, so $$\lvert z_m - z_n\rvert \le \operatorname{diam}(\Omega_n) \to 0$$. Hence $$\{z_n\}$$ is Cauchy and converges to some $$w$$.
3. For each fixed $$n$$, the tail $$z_m$$ ($$m \ge n$$) lies in the compact (hence closed) set $$\Omega_n$$, so its limit $$w \in \Omega_n$$.
4. Uniqueness: if $$w' \ne w$$ also lay in every $$\Omega_n$$, then $$\operatorname{diam}(\Omega_n) \ge \lvert w - w'\rvert > 0$$ for all $$n$$, contradicting $$\operatorname{diam}(\Omega_n) \to 0$$. $$\square$$
