---
title: "Conditions for diagonalizability"
topic: "Linear algebra"
order: 123
type: notes
note: "A complex matrix is diagonalizable iff its minimal polynomial has no repeated roots, iff its eigenvectors form a basis, iff algebraic equals geometric multiplicity; [[1,1],[0,1]] is not diagonalizable."
---

# 对角化条件

设 $$A$$ 为 $$\mathbb{C}$$ 上的 $$n$$ 阶矩阵，$$A$$ 可对角化 iff：

1. $$A$$ 的最小多项式没有重根；
2. $$A$$ 的特征向量构成一组基；
3. $$n$$ 个互异的特征值 $$\to$$ 特征多项式有 $$n$$ 个根 $$\to$$ 特征值没有重数；
4. 代数重数 $$=$$ 几何重数。

- 代数重数：$$\lambda$$ 出现的次数。
- 几何重数：含 $$\lambda$$ 为特征值的（Jordan）块数。

例：

$$\begin{pmatrix}1&1\\0&1\end{pmatrix}$$

不可对角化。

（注：第 3 条只是充分条件，不是必要条件。）
