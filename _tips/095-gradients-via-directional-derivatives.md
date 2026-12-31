---
title: "Gradients via directional derivatives"
topic: "Machine learning"
order: 95
type: notes
note: "Computes gradients from f(x+tu)-f(x) over t: the gradient of ||x||^2 is 2x and of x^T A x is (A+A^T)x, which is 2Ax only for symmetric A."
---

# Matrix Calculus

$$
\begin{aligned}
f'(x,u)&=\lim_{t\to0}\frac{f(x+tu)-f(x)}{t}\\
&=\langle\nabla f(x),u\rangle=\langle\nabla f(x)\mid u\rangle.
\end{aligned}
$$

$$\langle\cdot\mid\cdot\rangle$$ is the bra-ket of quantum mechanics, used to tell column vectors from row vectors.

**Example 1.** $$f(x)=\lVert x\rVert^{2}$$, $$x\in\mathbb{R}^{n}$$, where $$\lVert\cdot\rVert$$ is the Euclidean norm.

$$
\begin{aligned}
\frac{f(x+tu)-f(x)}{t}&=\frac{\lVert x+tu\rVert^{2}-\lVert x\rVert^{2}}{t}\\
&=2\langle x,u\rangle+t\lVert u\rVert^{2}\\
&\xrightarrow{t\to0}2\langle x,u\rangle=\langle\nabla f(x),u\rangle\\
&\Rightarrow\ \nabla f(x)=2x.
\end{aligned}
$$

By definition: $$\lVert x\rVert^{2}=x_1^{2}+\cdots+x_n^{2}$$ and $$\frac{\partial f}{\partial x_i}=2x_i$$, so $$\nabla f(x)=\left(\frac{\partial f}{\partial x_i}\right)_{i\in[n]}^{T}=2x$$.

**Example 2.** $$f(x)=x^{T}Ax$$, $$x\in\mathbb{R}^{n}$$.

$$
\begin{aligned}
\frac{f(x+tu)-f(x)}{t}&=\frac{(x+tu)^{T}A(x+tu)-x^{T}Ax}{t}\\
&=\frac{t^{2}u^{T}Au+tu^{T}Ax+tx^{T}Au}{t}\\
&\xrightarrow{t\to0}u^{T}Ax+x^{T}Au\\
&=x^{T}A^{T}u+x^{T}Au=\langle\nabla f(x),u\rangle\\
&\Rightarrow\ \nabla f(x)=(A+A^{T})x.
\end{aligned}
$$

Only if $$A=A^{T}$$ do we get $$\nabla f(x)=2(x^{T}A)^{T}=2Ax$$.
