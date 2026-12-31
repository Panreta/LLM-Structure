---
title: "Abel summation as discrete integration by parts"
topic: "Analysis tricks"
order: 29
type: image
file: "assets/tips/029.jpg"
note: "Handwritten note matching Σ a_i b_i = a_n B_n - Σ B_i (a_i - a_{i-1}) with integration by parts ∫ f dG = fG - ∫ G df, taking f(x_i) = a_i and g(x_i) = b_i."
---

Abel summation seen as discrete integration by parts. Write $$B_k = b_1 + \dots + b_k$$.

(The top of the page holds the end of an unrelated proof, partly cut off: since $$y^* \in [0, 1-m]$$ for $$y^* + m \le 1$$, we get $$M = \inf_{y^*}(y^* + m)(1 - y^*) \le \int_0^1 f(x)\,dx$$, which proves claim (2). Its small sketch in the corner is cut off.)

### Regrouping

$$\begin{aligned}
\sum_{i=1}^n a_nb_n &= (a_1 - a_2)b_1 + a_2(b_1 + b_2) + a_3b_3 + \cdots \\
&= (a_1 - a_2)b_1 + (a_2 - a_3)(b_1 + b_2) \\
&\qquad + a_3B_3 + a_4b_4 + \dots + a_nb_n \\
&= -\sum_{i=1}^{n-1}(a_i + a_{i+1})B_i + a_nB_n.
\end{aligned}$$

*Note:* the last line should read $$-\sum_{i=1}^{n-1}(a_{i+1} - a_i)B_i + a_nB_n$$ (a difference, not a sum); the left side should be $$\sum_{i=1}^n a_ib_i$$.

### Compare with integration by parts

$$\begin{aligned}
\int_0^M f(x)g(x)\,dx &= \int f(x)\,dG(x) \\
&= f(x)G(x) - \int G(x)\,df(x).
\end{aligned}$$

Take $$f(x_i) = a_i$$ and $$g(x_i) = b_i$$. Then the integral becomes $$\sum a_ib_i$$, $$fG$$ becomes $$a_nB_n$$, and $$\int G\,df$$ becomes a sum:

$$\sum a_ib_i = a_nB_n - \sum B_i(a_i - a_{i-1}).$$

*Note:* to match the regrouping above, the last sum is $$\sum_{i=1}^{n-1} B_i(a_{i+1} - a_i)$$.
