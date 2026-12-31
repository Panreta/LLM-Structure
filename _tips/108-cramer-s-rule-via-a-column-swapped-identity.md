---
title: "Cramer's rule via a column-swapped identity"
topic: "Miscellaneous"
order: 108
type: image
file: "assets/tips/108.jpg"
note: "Proves Cramer's rule by multiplying A by the identity with its i-th column replaced by x, so AS has b in column i and det(AS) = det(A)·x_i."
---

**Proof of Cramer's rule.**

Consider $$A \in M_n(K)$$, written by columns as $$A = (\vec a_1, \dots, \vec a_n)$$, and $$b \in \mathbb{R}^n$$, with $$b = (b_1, \dots, b_n)^T$$ and $$x = (x_1, \dots, x_n)^T$$ solving $$Ax = b$$. The claim:

$$x_i = \frac{\det(\vec a_1, \dots, \vec a_{i-1}, b, \vec a_{i+1}, \dots, \vec a_n)}{\det A}.$$

Let $$S$$ be the identity matrix with its $$i$$-th column replaced by $$x$$:

$$S = \begin{pmatrix}
1 & & x_1 & & \\
& \ddots & \vdots & & \\
& & x_i & & \\
& & \vdots & \ddots & \\
& & x_n & & 1
\end{pmatrix}$$

(the notes say "take the $$i$$-th column of $$I$$ by $$b$$").

*Note:* the column that goes into $$S$$ is $$x$$, as the matrix itself shows; it is $$AS$$ that then has $$b$$ in column $$i$$.

Then

$$AS = (\vec a_1, \dots, \vec a_{i-1}, b, \vec a_{i+1}, \dots, \vec a_n),$$

because column $$i$$ of $$AS$$ is $$Ax = b$$ and the other columns are $$A e_j = \vec a_j$$. Taking determinants:

$$\det(AS) = \det A\,\det S = \det(\vec a_1, \dots, \vec a_{i-1}, b, \vec a_{i+1}, \dots, \vec a_n).$$

*Note:* the notes stop here. The last step is that $$\det S = x_i$$ (expand along row $$i$$, or note $$S$$ is triangular after ignoring the other rows), so dividing by $$\det A \ne 0$$ gives the formula for $$x_i$$.
