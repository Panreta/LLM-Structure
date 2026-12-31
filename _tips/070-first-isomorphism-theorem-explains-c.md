---
title: "First isomorphism theorem explains +C"
topic: "Algebra"
order: 70
type: image
file: "assets/tips/070.jpg"
note: "With D=d/dx: C^1(ℝ)→C^0(ℝ), the first isomorphism theorem gives C^1/Ker D ≅ Im D, and since Ker D is the constants, an antiderivative is a coset F+C."
source: "Zhihu answer by Triviality"
---

Source: an online answer to "How should one understand the fundamental homomorphism theorem in group theory?" Condensed below.

### Why an indefinite integral has "+C"

A student once asked why every indefinite integral ends with "$$+C$$". The answer can be given with the first isomorphism theorem.

Let $$C^1(\mathbb{R})$$ be the set of continuously differentiable functions on the whole real line. It is a vector space. Ordinary differentiation

$$
D = \frac{d}{dx} : C^1(\mathbb{R}) \to C^0(\mathbb{R})
$$

is a linear map.

Call $$f$$ integrable if it is the derivative of some function, that is, $$f \in \operatorname{Im} D$$. (Here the image is all continuous functions, since every continuous function has an antiderivative.)

By the first isomorphism theorem,

$$
C^1(\mathbb{R}) / \ker D \cong \operatorname{Im} D .
$$

The inverse of this isomorphism is exactly "take the antiderivative". So an antiderivative is an element of the quotient space $$C^1(\mathbb{R}) / \ker D$$. Elements of a quotient are written as cosets, $$F + \ker D$$.

Now $$\ker D = C$$: the one-dimensional subspace of constant functions. So the answer is written as one function plus a constant.

### The same idea elsewhere

Another question of this kind: why is every solution of certain ordinary differential equations "one particular solution plus the general solution of the homogeneous equation"? The same explanation works.

The author adds that he thought of this while teaching calculus recitations, but did not actually explain it to students this way.
