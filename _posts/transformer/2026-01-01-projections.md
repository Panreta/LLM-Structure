---
title: Learned Q, K, V
order: 3
tex: '\mathrm{softmax}\left(\frac{Q W^Q \left(K W^K\right)^T}{\sqrt{d_k}}\right) V W^V'
---
- The final transformed embedding matrix is

$$
\begin{gathered}
\text{Attention}(Q W^Q, K W^K, V W^V)\\
= \text{softmax}\left(\frac{Q W^Q \left(K W^K\right)^T}{\sqrt{d_k}}\right) V W^V
\end{gathered}
$$

- Final output: dimension $$n\times d_v$$, i.e. $$n$$ embeddings of dimension $$d_v$$

- This gives one version of the transformed embeddings

- You can think of the process of take $$n$$ sausages, for each, take a bit of others judiciously and mix to make a new sausage that is in harmony with others.  😊 n-sausages in, n-sausages out

**In plain words.** $$W^Q, W^K, W^V$$ are learned. They let the model choose *what to compare* ($$W^Q, W^K$$) and *what to pass on* ($$W^V$$), instead of using the raw embeddings.

**The figure.** Each output bar is colored by how much it takes from each input. Switch to the made-up $$W$$: the same inputs now mix in a different way. With the mask on, a token can only take from itself and earlier tokens.
