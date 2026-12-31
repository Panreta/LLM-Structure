---
title: "Rules for manipulating finite sums"
topic: "Analysis tricks"
order: 64
type: pdf
file: "assets/tips/064.pdf"
pages: 1
note: "Lists sum rules (linearity, reindexing by a bijection, product of sums, swapping double sums written as 1^T A 1) and uses swapping j≤k ranges to rewrite Σ_k Σ_{j≤k} (a_{k-j}-a_{k-j-1})B_j."
---

### Properties of sums

1. Constants come out:
$$\sum c\,a_k = c\sum a_k$$

2. Sums split:
$$\sum (a_k + b_k) = \sum a_k + \sum b_k$$

3. Reindexing by a permutation $$\sigma$$:
$$\sum_{k\in K} a_k = \sum_{\sigma(k)\in K} a_{\sigma(k)}$$

4. Products of sums:
$$\sum_{j\in J,\,k\in K} a_j b_k = \Big(\sum_{j\in J} a_j\Big)\Big(\sum_{k\in K} b_k\Big)$$

5. Swapping the order:

$$
\sum_{j\in J}\sum_{k\in K} a_{j,k}
= \sum_{j\in J,\,k\in K} a_{j,k}
= \sum_{k\in K}\sum_{j\in J} a_{j,k}
$$

if $$J, K$$ [unreadable; likely "are finite"].

As a matrix picture: let $$\mathbf{1} \overset{\Delta}{=} (1, \dots, 1)^T \in \mathbb{R}^n$$ and $$A \overset{\Delta}{=} (a_{ij})$$. Then

$$
\sum_{j\in J}\sum_{k\in K} a_{j,k} = \mathbf{1}^T A \mathbf{1} .
$$

Under the double sum the notes write "DFS", i.e. there is an $$S$$ with $$S(j) = k$$ (the inner range may depend on the outer index). Then

$$
\sum_{j=1}^{n}\sum_{k=j}^{n} a_{j,k}
= \sum_{1\le j\le k\le n} a_{j,k}
= \sum_{k=1}^{n}\sum_{j=1}^{k} a_{j,k} .
$$

### Example

Substitute $$j = k - l$$:

$$
\begin{aligned}
&\sum_{k=0}^{n}\sum_{l=0}^{k} a_l \left(B_{k-l} - B_{k-l-1}\right) \\
&= \sum_{k=0}^{n}\sum_{j=0}^{k} a_{k-j}\left(B_j - B_{j-1}\right) \\
&= \sum_{k=0}^{n}\sum_{j=0}^{k} \left(a_{k-j} - a_{k-j-1}\right) B_j .
\end{aligned}
$$

Then swap the order by rule 5:

$$
= \sum_{j=0}^{n}\sum_{k=j}^{n} \left(a_{k-j} - a_{k-j-1}\right) B_j .
$$

*Note:* the second step (summation by parts) needs the conventions $$a_{-1} = 0$$ and $$B_{-1} = 0$$; the notes leave these implicit. Some lower limits are faint in the original and are read as 0.
