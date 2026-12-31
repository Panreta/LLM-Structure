---
title: "Lagrange's four-square theorem proof"
topic: "Combinatorics"
order: 2
type: pdf
file: "assets/tips/002.pdf"
pages: 3
note: "Proves every positive integer is a sum of four squares: a pigeonhole lemma gives a^2+b^2+1 ≡ 0 (mod p), Euler's four-square identity (via quaternion norms) reduces to primes, and a descent on m in mp = a^2+b^2+c^2+d^2 reaches m=1; it then notes that n = 4^k(8m+7) needs exactly four squares (Legendre's three-square theorem)."
---

**Theorem (Lagrange).** For every $$n\in\mathbb{Z}^+$$ there are $$x,y,z,w\in\mathbb{Z}$$ with $$n=x^2+y^2+z^2+w^2$$.

### Lemma

If $$p$$ is an odd prime, there are $$a,b\in\mathbb{Z}$$ with $$a^2+b^2+1\equiv 0 \pmod p$$.

*Proof.* Set

$$
\begin{aligned}
A&=\{a^2 \mid 0\le a\le \tfrac{p-1}{2}\},\\
B&=\{-b^2-1 \mid 0\le b\le \tfrac{p-1}{2}\}.
\end{aligned}
$$

1° Suppose $$a_1^2,a_2^2\in A$$ with $$a_1\ne a_2$$ and $$a_1^2\equiv a_2^2 \pmod p$$. Then $$a_1^2=a_2^2+kp$$ for some $$k\in\mathbb{Z}$$.
Since $$0\le a^2\le \left(\tfrac{p-1}{2}\right)^2\le \tfrac{p^2}{4}<p^2$$, we get $$a_2^2+kp\le p^2$$ with $$k>0$$. This leads to $$p^2-kp-a_2^2=0$$ and $$k^2+4a_2^2\ge 0$$, which is impossible.

*Note:* the argument in 1° is garbled in the original. The clean version: $$p$$ divides $$(a_1-a_2)(a_1+a_2)$$, but both factors are nonzero and smaller than $$p$$ in absolute value. So the elements of $$A$$ are distinct mod $$p$$.

2° In the same way, if $$-b_1^2-1=-b_2^2-1-kp$$ then $$b_1^2=b_2^2+kp$$: the same case as before. So the elements of $$B$$ are distinct mod $$p$$.

Now $$\lvert A\rvert+\lvert B\rvert=\left(\tfrac{p-1}{2}+1\right)\cdot 2=p+1$$ (the $$+1$$ counts the value $$0$$, which matters). But there are at most $$p$$ distinct residues mod $$p$$. So some $$a^2\in A$$ and $$-b^2-1\in B$$ satisfy $$a^2\equiv -b^2-1 \pmod p$$. ∎

### Euler's four-square identity

$$
\begin{aligned}
&(a^2+b^2+c^2+d^2)(w^2+x^2+y^2+z^2)\\
&=(aw+bx+cy+dz)^2\\
&\quad+(ax-bw-cz+dy)^2\\
&\quad+(ay+bz-cw-dx)^2\\
&\quad+(az-by+cx-dw)^2.
\end{aligned}
$$

*Proof.* Take the quaternions $$p=a+b\,i+c\,j+d\,k$$ and $$q=w+x\,i+y\,j+z\,k$$. The left side is $$p\bar p\,q\bar q$$. The right side is the expansion of $$(pq)\,\overline{(pq)}$$.

### Reduction to primes

Every $$n\in\mathbb{Z}^+$$ factors as $$p_1^{n_1}\cdots p_k^{n_k}$$ with $$p_1,\dots,p_k$$ prime. By Euler's identity, a product of sums of four squares is again a sum of four squares. So if every prime is a sum of four squares, so is $$n$$.

Since $$2=1^2+1^2+0^2+0^2$$, the goal becomes: every odd prime $$p$$ can be written as $$x^2+y^2+z^2+w^2$$.

### Descent

By the lemma there is $$m\in\mathbb{Z}$$ with $$mp=a^2+b^2+1^2+0^2$$.

- If $$m=1$$, we are done.
- If $$m>1$$, we want some $$0<m'<m$$ with $$m'p=a^2+b^2+c^2+d^2$$. Repeating this, we reach $$m=1$$.

**If $$m$$ is even.** In $$mp=a^2+b^2+c^2+d^2$$, either ① all of $$a,b,c,d$$ are even, or ② two are even and two are odd. Pair the terms so that each pair has the same parity; then $$a^2+b^2$$ and $$c^2+d^2$$ are even. Use

$$\frac{x^2+y^2}{2}=\left(\frac{x+y}{2}\right)^2+\left(\frac{x-y}{2}\right)^2.$$

Then $$mp=2\cdot\frac{a^2+b^2}{2}+2\cdot\frac{c^2+d^2}{2}$$, so

$$
\begin{aligned}
\frac{mp}{2}=&\left(\tfrac{a+b}{2}\right)^2+\left(\tfrac{a-b}{2}\right)^2\\
&+\left(\tfrac{c+d}{2}\right)^2+\left(\tfrac{c-d}{2}\right)^2.
\end{aligned}
$$

Choose $$m'=\tfrac{mp}{2}<m$$.

*Note:* $$m'=\tfrac{m}{2}$$ is meant. The original also lists only cases ① and ②; the case "all four odd" works the same way.

**If $$m$$ is odd.** Choose $$w,x,y,z\in\left(-\tfrac m2,\tfrac m2\right)$$ with

$$a\equiv w,\ b\equiv x,\ c\equiv y,\ d\equiv z \pmod m.$$

Then $$w^2+x^2+y^2+z^2<m^2$$ and $$w^2+x^2+y^2+z^2\equiv 0 \pmod m$$. Set $$w^2+x^2+y^2+z^2=km$$ with $$0<k<m$$.

By Euler's identity, the left side is $$(mp)(km)=km^2p$$.
Clearly $$m\mid aw+bx+cy+dz$$, and $$m$$ divides each of the other three terms on the right side too. So

$$kp=\sum_{i=1}^{4}\left(\frac{\text{RHS term}_i}{m}\right)^2,\qquad k<m.$$

*Note:* in the handwriting the denominator looks like a 2; it must be $$m$$.

This proves Lagrange's four-square theorem. ∎

### Application: which numbers need all four squares?

If $$4n=a^2+b^2+c^2$$, then $$a,b,c$$ must all be even, and $$n=\left(\tfrac a2\right)^2+\left(\tfrac b2\right)^2+\left(\tfrac c2\right)^2$$.

Take $$n=4^k(8m+7)$$. If $$n=a^2+b^2+c^2$$, dividing by 4 repeatedly gives $$\tilde a,\tilde b,\tilde c$$ with $$8m+7=\tilde a^2+\tilde b^2+\tilde c^2$$. Then $$7\equiv \tilde a^2+\tilde b^2+\tilde c^2 \pmod 8$$. But such 3 numbers do not exist (squares mod 8 are only $$0,1,4$$).

- **Necessity:** if $$n=4^k(8m+7)$$, then $$n$$ cannot be written as a sum of 3 squares.
- **Sufficiency:** Legendre's three-square theorem.
