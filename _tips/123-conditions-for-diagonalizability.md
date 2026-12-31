---
title: "Conditions for diagonalizability"
topic: "Linear algebra"
order: 123
type: notes
note: "A complex matrix is diagonalizable iff its minimal polynomial has no repeated roots, iff its eigenvectors form a basis, iff algebraic equals geometric multiplicity; [[1,1],[0,1]] is not diagonalizable."
---

Let $$A$$ be an $$n\times n$$ matrix over $$\mathbb{C}$$. $$A$$ is diagonalizable iff:

1. the minimal polynomial of $$A$$ has no repeated roots;
2. the eigenvectors of $$A$$ form a basis;
3. $$n$$ distinct eigenvalues $$\to$$ the characteristic polynomial has $$n$$ roots $$\to$$ no eigenvalue is repeated;
4. algebraic multiplicity $$=$$ geometric multiplicity.

- Algebraic multiplicity: the number of times $$\lambda$$ appears (as a root of the characteristic polynomial).
- Geometric multiplicity: the number of (Jordan) blocks with eigenvalue $$\lambda$$.

Example:

$$\begin{pmatrix}1&1\\0&1\end{pmatrix}$$

is not diagonalizable.

(Note: condition 3 is only sufficient, not necessary.)
