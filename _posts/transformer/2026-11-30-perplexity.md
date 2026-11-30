---
title: Perplexity
order: 7
tex: '\text{Perplexity} = e^{-\frac{1}{n}\sum_{i=1}^n \log P(w_i \mid w_{<i})}'
---
After the last layer, a linear map and a softmax turn each token's vector into $$P(\text{next word})$$ over the whole vocabulary. Training makes the true next word likely.

- Another way to look at the progress is perplexity

$$
\begin{aligned}
\text{Perplexity} &= e^{-\frac{1}{n}\sum_{i=1}^n \log P(w_i \mid w_{<i})}\\
&= \frac{1}{P(w_n w_{n-1}\ldots w_1)^{\frac{1}{n}}}
\end{aligned}
$$

- Log perplexity = avg log loss

$$\log(\text{Perplexity}) = -\frac{1}{n}\sum_{i=1}^n \log P(w_i \mid w_{<i})$$

**In plain words.** Perplexity is $$1$$ over the geometric mean of the probabilities the model gave the true words. Perplexity $$k$$ means: on average, the model is as unsure as picking among $$k$$ equally likely words. Lower is better; $$1$$ is perfect.

The second equality is the chain rule: $$P(w_1 \ldots w_n) = \prod_i P(w_i \mid w_{<i})$$.

**The figure.** Left: the probability each model gave each true word. Right: perplexity $$= e^{\text{avg log loss}}$$. The probabilities are made up.
