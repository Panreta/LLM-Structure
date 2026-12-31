---
title: "Continuity versus open-set images"
topic: "Analysis tricks"
order: 62
type: image
file: "assets/tips/062.png"
note: "Continuous functions need not map open sets to open sets (x^2 or |x| sends (-1,1) to [0,1)), and an open map need not be continuous (f(x)=x for x≠0, f(0)=1/2 maps (-1,1) onto (-1,0)∪(0,1) yet jumps at 0)."
---

### Continuous does not mean open sets go to open sets

A continuous function need not map open sets to open sets. Examples are everywhere. Take $$f(x) = x^2$$ or $$f(x) = \lvert x\rvert$$. Both map the open set $$(-1,1)$$ onto $$[0,1)$$, which is not open. Yet $$f$$ is continuous on $$(-1,1)$$.

### Open sets to open sets does not mean continuous

Also, a function that maps open sets to open sets need not be continuous. For example, define the piecewise function

$$
f(x) = \begin{cases}
\dfrac{x^2}{x}, & x \ne 0, \\[2mm]
x = \dfrac{1}{2}, & x = 0 .
\end{cases}
$$

It is defined on the open interval $$(-1,1)$$. It is easy to show that it maps $$(-1,1)$$ onto $$(-1,0) \cup (0,1)$$. That range is a union of two open intervals, so it is open too. So $$f$$ maps this open set to an open set, but $$f$$ is discontinuous at $$x = 0$$.

*Note:* the second line of the case formula is meant as $$f(0) = \frac{1}{2}$$. Also, the example only checks the single set $$(-1,1)$$: a small interval around 0, such as $$(-0.1, 0.1)$$, maps to $$(-0.1,0)\cup(0,0.1)\cup\{\tfrac12\}$$, which is not open.
