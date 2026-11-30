---
title: Attention
order: 2
tex: '\text{attention}(Q, K, V) = \text{softmax}\left(\frac{Q K^T}{s}\right) V'
---
- To make the above more general, we can imagine 3 separate matrices:
  - Query matrix $$Q$$ of dimension $$n \times d_{model}$$
  - Key matrix $$K$$ of dimension $$n \times d_{model}$$
  - Value matrix $$V$$ of dimension $$n \times d_{model}$$
- For ease of understanding, **think of $$Q, K$$ as just the same matrix as $$V$$**.
- Attention weight matrix: $$\text{softmax}\left(\frac{Q K^T}{s}\right)$$, with $$s$$ a scaling factor
- The overall transformation is:

$$\text{attention}(Q, K, V) = \text{softmax}\left(\frac{Q K^T}{s}\right) V$$

Here $$n = T$$ and $$d_{model} = d$$.

**In plain words.** Row $$i$$ of the weight matrix says how much token $$i$$ takes from each token. Each row adds up to $$1$$. So the new token $$i$$ is a weighted average of the old tokens.

**The figure** uses 6 made-up 2-D embeddings with $$Q = K = V = X$$. Similar directions give a big dot product, so a big weight.

- Small $$s$$: one weight near $$1$$. The output jumps to the best match.
- Large $$s$$: all weights equal. The output is the plain average.
