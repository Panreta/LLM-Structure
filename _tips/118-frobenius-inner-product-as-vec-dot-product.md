---
title: "Frobenius inner product as vec dot product"
topic: "Linear algebra"
order: 118
type: notes
note: "The Frobenius inner product Tr(A^T B) equals the ordinary dot product of the flattened matrices, so matrices with it are isometric to R^{n^2}; plus a note on numpy reshape(-1)."
---

# Frobenius inner product

Let $$\mathcal{A}$$ be the vector space with elements $$A\in\mathbb{R}^{n\times n}$$, and $$\mathcal{V}$$ the vector space with elements $$v\in\mathbb{R}^{n^{2}}$$. Then

$$\left(\mathcal{A},\langle\cdot,\cdot\rangle_F\right)\cong\left(\mathcal{V},\langle\cdot,\cdot\rangle\right),$$

where

$$
\begin{aligned}
\langle A,B\rangle_F&:=\mathrm{Tr}\left(A^{T}B\right)=\sum_{i,j\in[n]}a_{ji}b_{ji}\\
&=\sum_{i,j\in[n]}a_{ij}b_{ij}=\langle\mathrm{vec}(A),\mathrm{vec}(B)\rangle,
\end{aligned}
$$

and $$\mathrm{vec}(A):=$$ `A.reshape(-1)`.

- `column = matrix.reshape(-1, 1)`: I want 1 column only, you figure out the rows.
- `row = matrix.reshape(1, -1)`: I want 1 row only, you figure out the columns.
