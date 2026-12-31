---
title: "Egyptian fraction decomposition of a/b"
topic: "Analysis tricks"
order: 46
type: pdf
file: "assets/tips/046.pdf"
pages: 1
note: "Shows any a/b is a sum of distinct unit fractions by repeatedly using 1/n = 1/(n+1) + 1/(n(n+1)) on a copies of 1/b, at most a-1 steps, e.g. 9/10 = 1/2 + 1/5 + 1/6 + 1/30 = 1/2 + 1/3 + 1/15."
---

Example:

$$\frac9{10}=\frac12+\frac13+\frac1{15}.$$

Question: can every fraction be written as a sum of distinct unit fractions?

$$\frac ab\overset{?}{=}\sum_{i\in I}\frac1{n_i}.$$

### Proof

The key identity:

$$\frac1n=\frac1{n+1}+\frac1{n(n+1)}=\frac1{n+1}\Big(\frac{n+1}{n}\Big)=\frac1n.\qquad(1)$$

Write $$a/b$$ as $$a$$ copies of $$1/b$$, keep one, and split the other $$a-1$$ copies by (1):

$$\begin{aligned}
\frac ab&=\underbrace{\frac1b+\cdots+\frac1b}_{a\text{ times}}\\
&\overset{(1)}{=}\frac1b+\Big[\frac1{b+1}+\frac1{b(b+1)}\Big]+\cdots+\Big[\frac1{b+1}+\frac1{b(b+1)}\Big]\\
&=\frac1b+\underbrace{\frac{a-1}{b+1}}_{I_1}+\underbrace{\frac{a-1}{b(b+1)}}_{I_2}.
\end{aligned}$$

Repeat on each part. With $$b_0=b(b+1)$$:

$$\begin{aligned}
I_1:\ \frac{a-1}{b+1}&=\frac1{b+1}+\Big[\frac1{b+2}+\frac1{(b+1)(b+2)}\Big](a-2),\\
I_2:\ \frac{a-1}{b_0}&=\frac1{b_0}+\Big[\frac1{b_0+1}+\frac1{b_0(b_0+1)}\Big](a-2).
\end{aligned}$$

*Note:* in the $$I_2$$ line the first term in the handwriting looks like $$\frac1{b_0+1}$$; following the $$I_1$$ pattern it should be $$\frac1{b_0}$$.

So in at most $$a-1$$ steps we get

$$\frac ab=\sum_{i\in I}\frac1{n_i}.\qquad\square$$

### Example

Splitting $$\frac9{10}=\frac1{10}+\big(\frac1{11}+\frac1{10\times 11}\big)\times 8$$ directly is crossed out. Instead:

$$\frac9{10}=\frac12+\frac25,\qquad \frac25=\frac15+\Big(\frac16+\frac1{30}\Big),$$

so

$$\frac9{10}=\frac12+\frac15+\frac16+\frac1{30}.$$

Check: $$\frac{15+6+5+1}{30}=\frac{27}{30}=\frac9{10}$$.
