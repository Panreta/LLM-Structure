---
title: "Huffman coding and Shannon entropy"
topic: "Combinatorics"
order: 1
type: notes
note: "Frames optimal prefix coding as minimizing Σ p_i l_i under Kraft's inequality Σ 2^{-l_i} ≤ 1, relaxes the lengths to reals, and with a Lagrange multiplier gets l_i = log2(1/p_i), so the best code length lies between the entropy H(p) and H(p)+1."
---

# Huffman Coding

*Jason Freddie*

Consider we are facing a character-coding problem: we have some characters to be stored.

<table>
<tr><th></th><th>a</th><th>b</th><th>c</th><th>d</th><th>e</th><th>f</th></tr>
<tr><td>Frequency (in thousands)</td><td>45</td><td>13</td><td>12</td><td>16</td><td>9</td><td>5</td></tr>
<tr><td>Fixed-length codeword</td><td>000</td><td>001</td><td>010</td><td>011</td><td>100</td><td>101</td></tr>
<tr><td>Variable-length codeword</td><td>0</td><td>101</td><td>100</td><td>111</td><td>1101</td><td>1100</td></tr>
</table>

With the fixed-length codeword we use $$(45+\dots+5)\times 3\times 1000 = 300{,}000$$ bits,

but with the variable-length codeword we use only

$$\begin{aligned}
&\bigl(45\times 1 + (13+12+16)\times 3 + (9+5)\times 4\bigr)\times 1000 \\
&= 224{,}000
\end{aligned}$$

bits.

In more mathematical terms: low frequency times long length gives the minimum, which is the rearrangement inequality.

Also, the code we use is a prefix code: no codeword is a prefix of another.

We can formulate the codeword problem as finding

$$\min_{T} B(T) = \min_{T} \sum_{c\in C} \mathrm{freq}(c)\, d_T(c),$$

where in our table $$C=\{a,b,c,d,e,f\}$$ and $$d_T(c)$$ is the depth of the character in a given tree $$T$$.

Why build a tree? Tree height is a very good approximation of entropy.

## 1. Shannon's Source Coding Theorem and Entropy

In this part we show that Shannon's entropy is the best one can do for codewords.

First, a simple observation gives the following inequality, which shows why we need prefix codes.

**Theorem (Kraft's inequality).** Let $$f: c \mapsto f(c) \in \{0,1\}^{*}$$ be a coding of $$c$$, and $$l: \{0,1\}^{*}\to\mathbb{Z}^{+}$$ the length. For any prefix code $$f$$,

$$\sum_{c\in C} 2^{-l(f(c))} \le 1.$$

The proof is on Wikipedia and is quite long.

Arrange $$C=\{c_i\}_{i=1}^{n}$$ and set $$l_i := l\circ f(c_i)$$. Then we want to solve the optimization problem

$$\begin{aligned}
&\min_{l_1,\dots,l_n\in\mathbb{Z}^{+}} \sum_{i\in[n]} l_i p_i \\
&\text{s.t.} \quad \sum_{i\in[n]} 2^{-l_i} \le 1,
\end{aligned}$$

where $$p_i = \dfrac{\mathrm{freq}(c_i)}{\sum_{i\in[n]} \mathrm{freq}(c_i)}$$. Next, since

$$\min_{l\in\mathbb{R}^{n}} \sum_{i\in[n]} l_i p_i \le \min_{l\in(\mathbb{Z}^{+})^{n}} \sum_{i\in[n]} l_i p_i,$$

we change to solving

$$\begin{aligned}
&\min_{l_1,\dots,l_n\in\mathbb{R}} \sum_{i\in[n]} l_i p_i \\
&\text{s.t.} \quad \sum_{i\in[n]} 2^{-l_i} \le 1.
\end{aligned}$$

This is the usual relaxation of an integer optimization problem.

First, suppose $$\sum_{i\in[n]} 2^{-l_i} < 1$$, i.e. we are in the interior of the feasible set. Then $$l_i > 0$$ for all $$i$$: if some $$l_{i^{*}} \le 0$$, then $$2^{-l_{i^{*}}} \ge 1$$, contradicting $$\sum_{i\in[n]} 2^{-l_i} < 1$$.

Next, let $$\{l_i^{*}\}_{i\in[n]}$$ be a solution. Since every $$l_i > 0$$, we can choose $$l_i^{*} > l_i^{**} > 0$$, so that

$$\sum_{i\in[n]} l_i^{**} p_i < \sum_{i\in[n]} l_i^{*} p_i,$$

contradicting that $$\{l_i^{*}\}$$ is a solution. So the optimum is not in the interior, and the problem becomes

$$\begin{aligned}
&\min_{l_1,\dots,l_n\in\mathbb{R}} \sum_{i\in[n]} l_i p_i \\
&\text{s.t.} \quad \sum_{i\in[n]} 2^{-l_i} = 1.
\end{aligned}$$

This is much simpler. Set $$q_i := 2^{-l_i}$$ and

$$L(l;\lambda) = \sum_{i\in[n]} p_i \log\frac{1}{q_i} + \lambda\Bigl(\sum_{i\in[n]} q_i - 1\Bigr).$$

Setting the derivative to zero gives $$q_i = p_i$$, so $$l_i = \log_2 \dfrac{1}{p_i}$$.

Then we get Shannon's entropy.

## 2. From Entropy to Huffman Coding

Set $$H(p) := \sum_{i\in[n]} p_i \log_2\dfrac{1}{p_i}$$, with $$H: \Delta^{n}\to\mathbb{R}$$. Since the minimum over $$\mathbb{R}^{n}$$ is at most the minimum over $$\mathbb{N}^{n}$$,

$$H(p) \le \sum_{i\in[n]} p_i\, d_T(c_i) \le H(p) + 1.$$

So building a binary tree is a good approximation to Shannon's entropy, and one can show that the cost of the code is at most 1 bit above Shannon's entropy.
