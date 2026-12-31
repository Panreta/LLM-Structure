---
title: "Bernoulli's table of power sums"
topic: "Miscellaneous"
order: 110
type: image
file: "assets/tips/110.png"
note: "Jakob Bernoulli's Latin table of sum of n^c for c = 1..10 and his general formula whose coefficients A, B, C, D = 1/6, -1/30, 1/42, -1/30 are the Bernoulli numbers."
source: "Jakob Bernoulli, Ars Conjectandi (Summae Potestatum page, scanned/typeset excerpt)"
---

*A page from Jakob Bernoulli's* Ars Conjectandi *(1713), in Latin. Bernoulli writes $$\int$$ for "sum of" and $$nn$$ for $$n^2$$. The table is reproduced; the Latin text is translated.*

"... And if one wants to go on step by step to higher powers, one may easily set up the following little table:"

**Sums of powers**

$$\begin{aligned}
\textstyle\int n &= \tfrac12 nn + \tfrac12 n \\
\textstyle\int nn &= \tfrac13 n^3 + \tfrac12 nn + \tfrac16 n \\
\textstyle\int n^3 &= \tfrac14 n^4 + \tfrac12 n^3 + \tfrac14 nn \\
\textstyle\int n^4 &= \tfrac15 n^5 + \tfrac12 n^4 + \tfrac13 n^3 - \tfrac1{30} n \\
\textstyle\int n^5 &= \tfrac16 n^6 + \tfrac12 n^5 + \tfrac5{12} n^4 - \tfrac1{12} nn
\end{aligned}$$

$$\begin{aligned}
\textstyle\int n^6 = {} & \tfrac17 n^7 + \tfrac12 n^6 + \tfrac12 n^5 \\
& - \tfrac16 n^3 + \tfrac1{42} n \\
\textstyle\int n^7 = {} & \tfrac18 n^8 + \tfrac12 n^7 + \tfrac7{12} n^6 \\
& - \tfrac7{24} n^4 + \tfrac1{12} nn \\
\textstyle\int n^8 = {} & \tfrac19 n^9 + \tfrac12 n^8 + \tfrac23 n^7 \\
& - \tfrac7{15} n^5 + \tfrac29 n^3 - \tfrac1{30} n \\
\textstyle\int n^9 = {} & \tfrac1{10} n^{10} + \tfrac12 n^9 + \tfrac34 n^8 \\
& - \tfrac7{10} n^6 + \tfrac12 n^4 - \tfrac1{12} nn \\
\textstyle\int n^{10} = {} & \tfrac1{11} n^{11} + \tfrac12 n^{10} + \tfrac56 n^9 \\
& - 1n^7 + 1n^5 - \tfrac12 n^3 + \tfrac5{66} n
\end{aligned}$$

*Note:* the last term of $$\int n^9$$ should be $$-\tfrac{3}{20}nn$$, not $$-\tfrac{1}{12}nn$$ (this is a known slip in Bernoulli's table; check with $$n = 1$$, where the sum must equal $$1$$).

"Indeed, whoever looks closely at the law of progression there can continue the table without these roundabout calculations. Taking $$c$$ as the exponent of any power, the sum of all $$n^c$$ is"

$$\begin{aligned}
\textstyle\int n^c = {} & \frac{1}{c+1}n^{c+1} + \frac12 n^c + \frac{c}{2}An^{c-1} \\
& + \frac{c(c-1)(c-2)}{2\cdot3\cdot4}Bn^{c-3} \\
& + \frac{c(c-1)(c-2)(c-3)(c-4)}{2\cdot3\cdot4\cdot5\cdot6}Cn^{c-5} \\
& + \frac{c(c-1)\cdots(c-6)}{2\cdot3\cdots8}Dn^{c-7} + \cdots
\end{aligned}$$

"and so on, lowering the exponent of $$n$$ by two each time, until one reaches $$n$$ or $$nn$$. The capital letters $$A, B, C, D$$, etc. stand in order for the coefficients of the last terms of $$\int nn$$, $$\int n^4$$, $$\int n^6$$, $$\int n^8$$, etc., namely"

$$A = \frac16,\quad B = -\frac1{30},\quad C = \frac1{42},\quad D = -\frac1{30}.$$

(Bernoulli writes $$c\cdot c-1\cdot c-2$$ for $$c(c-1)(c-2)$$.) These $$A, B, C, D, \dots$$ are today called the Bernoulli numbers $$B_2, B_4, B_6, B_8, \dots$$
