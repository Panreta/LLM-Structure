---
title: "KL divergence and cross-entropy loss"
topic: "Machine learning"
order: 97
type: pdf
file: "assets/tips/097.pdf"
pages: 1
note: "Shows by concavity of log (Jensen) that KL divergence is nonnegative, splits it into negative entropy plus cross-entropy, and so motivates cross-entropy as a loss."
---

**Loss function:** it measures the difference between the output and the real value.

### 1. Difference between two distributions

Let $$y_i \ge 0$$, $$y_i' \ge 0$$, with $$\sum_{i=1}^n y_i = 1$$ and $$\sum_{i=1}^n y_i' = 1$$.

Let $$u_i = \log y_i$$ and $$v_i = \log y_i'$$. Then $$u_i - v_i = \log\frac{y_i}{y_i'}$$, and its mean under $$y$$ is the KL divergence:

$$E_{y}\Big(\log\frac{y_i}{y_i'}\Big) = \sum_{i=1}^n y_i \log\frac{y_i}{y_i'}.$$

Since $$\log$$ is concave (Jensen's inequality):

$$\begin{aligned}
\sum_{i=1}^n y_i \log\frac{y_i}{y_i'} &= -\sum_{i=1}^n y_i \log\frac{y_i'}{y_i} \\
&\ge -\log \sum_{i=1}^n y_i\,\frac{y_i'}{y_i} = -\log 1 = 0.
\end{aligned}$$

So the KL divergence is $$\ge 0$$, and it can serve as a loss function.

Split it into two parts:

$$\begin{aligned}
\text{KL-D} &= \sum_{i=1}^n y_i \log\frac{y_i}{y_i'} \\
&= \sum_{i=1}^n y_i \log y_i - \sum_{i=1}^n y_i \log y_i' \\
&= E_{y}(\log y_i) - E_{y}(\log y_i').
\end{aligned}$$

The notes then write

$$E_{y}(\log y_i) \le -\log \sum_{i=1}^n y_i\cdot\frac{1}{y_i} = 0.$$

*Note:* $$\sum_i y_i \cdot (1/y_i) = n$$, not $$1$$, so this line is off. Jensen actually gives $$\sum_i y_i\log y_i \ge -\log n$$. The conclusion $$E_y(\log y_i) \le 0$$ is still true, simply because each $$y_i \le 1$$.

Since KL-D $$\ge 0$$ and the first part is $$\le 0$$, the second part satisfies

$$-\sum_{i=1}^n y_i \log y_i' \ge 0.$$

This is the cross-entropy. So the cross-entropy loss is closely related to the KL divergence: it is the KL divergence plus the entropy of $$y$$, which does not depend on the model.

Margin note: *Application: 1. measure the difference between two distributions.*

### 2. With entropy

$$H = -\sum_{i=1}^n p(x_i)\log p(x_i) = -E_{p}(\log p_i).$$

$$\begin{aligned}
D_{KL}(P \Vert Q) &= \sum_{i=1}^n p(x_i)\big[\log p(x_i) - \log q(x_i)\big] \\
&= E_{p}\big[\log p(x_i)\big] - E_{p}\big[\log q(x_i)\big].
\end{aligned}$$
