---
title: Multi-head attention
order: 5
tex: '[\mathrm{head}_1, \dots, \mathrm{head}_h]\, W^O, \quad d_k = d/h'
---
Run attention $$h$$ times in parallel. Each head has its own $$W_i^Q, W_i^K, W_i^V$$, of size $$d \times d_k$$ with $$d_k = d/h$$.

$$
\mathrm{head}_i = \mathrm{softmax}\Big(Q_i K_i^\top / \sqrt{d_k} + M\Big) V_i \in \mathbb{R}^{T \times d_k}
$$

Put the $$h$$ outputs side by side: $$h \cdot d_k = d$$ numbers per token again. Then $$W^O$$ ($$d \times d$$) mixes them:

$$
[\mathrm{head}_1, \dots, \mathrm{head}_h]\, W^O \in \mathbb{R}^{T \times d}
$$

The cost is about the same as one head of size $$d$$.

**Fact:** each head gets its own weight matrix, so each head can attend in its own way.

**Guess (not proven):** heads split the work, e.g. one head looks at the previous word, another at the subject of the sentence. Studies have found some heads like this, but many heads have no clear job, and the model is not told to split the work this way.

**The figure.** The head patterns are **made up** to show the idea. They are not from a trained model.
