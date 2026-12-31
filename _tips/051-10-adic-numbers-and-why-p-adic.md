---
title: "10-adic numbers and why p-adic"
topic: "Analysis tricks"
order: 51
type: pdf
file: "assets/tips/051.pdf"
pages: 1
note: "Shows in the 10-adic numbers ...142857143 times 7 = 1 so it equals 1/7 and ...999 = -1, and explains x^2 = x has 4 solutions there because 10 = 2 x 5 gives zero divisors, which is why one uses p-adic numbers (an integral domain)."
---

### 1. Fractions and negative numbers

In the 10-adic numbers, digits may go on forever to the left.

**A fraction.** Find

$$7\times\ \ldots142857143=1.$$

(Check: $$7\times142857143=1000000001$$, and the pattern continues to the left.) So

$$\frac17=\ \ldots142857143\quad\text{in the 10-adic sense.}$$

**A negative number.** Find

$$1+\ \ldots9999=0$$

(every carry ripples away to the left). So

$$\ldots99=-1\quad\text{in the 10-adic sense.}$$

**How to find them.**

- Fraction: use multiplication. If $$a\,d=a\,\frac bc$$, then $$d=\frac bc$$.
- Negative number: use addition. If $$a+d=a+c$$, then $$d=c$$.

### 2. Why $$x^2=x$$ has 4 solutions in the 10-adic sense

Because $$10=2\times5\equiv0\pmod{10}$$, the rule "$$ab=0\Rightarrow a=0$$ or $$b\ne0$$" fails: there are zero divisors. Then $$x^2=x$$, i.e. $$x(x-1)=0$$, has solutions besides $$0$$ and $$1$$.

*Note:* the rule should read "$$ab=0\Rightarrow a=0$$ or $$b=0$$".

That's why we need $$p$$-adic numbers ($$p$$ prime): the $$p$$-adic numbers form an integral domain ($$ab=0\Rightarrow a=0,\ b=0$$).

*Note:* in an integral domain, $$ab=0$$ implies $$a=0$$ **or** $$b=0$$.
