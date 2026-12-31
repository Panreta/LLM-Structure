---
title: "Abel summation algebraic derivation"
topic: "Analysis tricks"
order: 27
type: image
file: "assets/tips/027.png"
note: "Writes a_k = A_k - A_{k-1} and regroups to get a_1b_1 + ... + a_nb_n = A_1(b_1-b_2) + ... + A_{n-1}(b_{n-1}-b_n) + A_n b_n."
source: "Zhihu video"
---

The algebra behind Abel summation (from a video frame). Let $$A_k = a_1 + \dots + a_k$$, so $$a_1 = A_1$$ and $$a_k = A_k - A_{k-1}$$.

$$\begin{aligned}
&a_1b_1 + a_2b_2 + \dots + a_nb_n \\
&= A_1b_1 + (A_2 - A_1)b_2 + (A_3 - A_2)b_3 \\
&\qquad + \dots + (A_n - A_{n-1})b_n
\end{aligned}$$

Move $$A_1$$ together:

$$\begin{aligned}
&= A_1(b_1 - b_2) + A_2b_2 + (A_3 - A_2)b_3 \\
&\qquad + \dots + (A_n - A_{n-1})b_n
\end{aligned}$$

Then $$A_2$$:

$$\begin{aligned}
&= A_1(b_1 - b_2) + A_2(b_2 - b_3) + A_3b_3 \\
&\qquad + \dots + (A_n - A_{n-1})b_n \\
&= \cdots
\end{aligned}$$

and so on, until

$$\begin{aligned}
&= A_1(b_1 - b_2) + A_2(b_2 - b_3) + A_3(b_3 - b_4) + \cdots \\
&\qquad + A_{n-1}(b_{n-1} - b_n) + A_nb_n.
\end{aligned}$$
