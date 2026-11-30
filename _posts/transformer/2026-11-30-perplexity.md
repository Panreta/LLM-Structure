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

**In practice.** The chart below (from OpenAI) tracks base-model log-perplexity, i.e. average log loss, over time:

![Base model log-perplexity of OpenAI models, 2022 to 2026, falling from about 0.99 to about 0.76](assets/img/log-perplexity.png)

- Lower is better. From about $$0.99$$ (GPT-3.5) to about $$0.76$$ (GPT-6.2 Astra): perplexity $$e^{0.99} \approx 2.7$$ down to $$e^{0.76} \approx 2.1$$.
- These numbers depend on the test text and the tokenizer, so only compare points within one chart.
- The labels on the dashed lines ("Useful coder", …) are the chart's own claims about what models could do at that level, not something perplexity proves.

**The figure.** Left: the probability each model gave each true word. Right: perplexity $$= e^{\text{avg log loss}}$$. The probabilities are made up.
