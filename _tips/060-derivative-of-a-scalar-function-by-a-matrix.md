---
title: "Derivative of a scalar function by a matrix"
topic: "Analysis tricks"
order: 60
type: image
file: "assets/tips/060.jpg"
note: "Defines the derivative of a scalar function f(X) of an m x n matrix X as the m x n matrix of partial derivatives df/dx_ij."
source: "Zhihu (watermark)"
---

Let $$\mathbf{X} = (x_{ij})_{m\times n}$$ be an $$m \times n$$ matrix. Let

$$
f(\mathbf{X}) = f(x_{11}, x_{12}, \dots, x_{1n}, x_{21}, \dots, x_{mn})
$$

be a function of the $$mn$$ variables. Suppose every partial derivative $$\dfrac{\partial f}{\partial x_{ij}}$$ exists ($$i = 1, \dots, m$$; $$j = 1, \dots, n$$).

The derivative of $$f(\mathbf{X})$$ with respect to the matrix $$\mathbf{X}$$ is defined as the $$m \times n$$ matrix of these partials:

$$
\frac{d}{d\mathbf{X}} f(\mathbf{X})
= \left(\frac{\partial f}{\partial x_{ij}}\right)_{m\times n}
= \begin{pmatrix}
\dfrac{\partial f}{\partial x_{11}} & \cdots & \dfrac{\partial f}{\partial x_{1n}} \\
\vdots & \ddots & \vdots \\
\dfrac{\partial f}{\partial x_{m1}} & \cdots & \dfrac{\partial f}{\partial x_{mn}}
\end{pmatrix} .
$$

So the derivative has the same shape as $$\mathbf{X}$$.
