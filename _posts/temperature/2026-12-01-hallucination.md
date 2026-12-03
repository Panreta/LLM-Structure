---
title: Hallucination
order: 6
tex: '\Pr(\text{wrong}) = 1 - p_c(T)'
---
**What it is.** A hallucination is an answer that is fluent and sure of itself, but false or unsupported. There are two kinds:

- *Factuality*: wrong about the world. "The capital of Australia is Sydney."
- *Faithfulness*: wrong about the input. A summary that adds a number the article never gave.

The model is not lying. It has no separate store of facts to check against. It only has $$p(\text{next token} \mid \text{text so far})$$, and it samples from it. A true sentence and a false one are produced the same way.

**1. One answer.**

Let $$c$$ be the correct token and $$p_c(T)$$ its probability at temperature $$T$$. Sampling gives a wrong answer with probability

$$
\Pr(\text{wrong}) = 1 - p_c(T).
$$

Temperature moves this number. Which way it moves depends on whether the model's top choice is right.

- **The model knows**, $$c = \arg\max_j z_j$$. Cooling helps: $$p_c(T) \to 1$$ as $$T \to 0^+$$. Heating hurts: $$p_c(T) \to 1/n$$.
- **The model does not know**, $$c \ne \arg\max_j z_j$$. Cooling makes it worse: $$p_c(T) \to 0$$. Now the model gives the same wrong answer every time, with probability near $$1$$. That is a confident hallucination.

**A cold model always looks sure.** Let $$k$$ be the top index and $$\beta = 1/T$$. Since $$\ln p_k = \beta z_k - \ln \sum_j e^{\beta z_j}$$,

$$
\frac{d}{d\beta}\ln p_k = z_k - \textstyle\sum_j p_j z_j \;\ge\; 0,
$$

because $$z_k$$ is the largest logit and $$\sum_j p_j z_j$$ is an average of logits. So the top probability only grows as $$T$$ falls. Cooling hides doubt; it does not add knowledge.

**2. Long answers.**

An answer with $$L$$ facts is wrong somewhere unless every fact is right. If fact $$i$$ is right with probability $$p_{c,i}$$, and we treat the facts as independent,

$$
\Pr(\text{some error}) = 1 - \prod_{i=1}^{L} p_{c,i}.
$$

If each fact fails with the same small probability $$\varepsilon$$:

$$
1 - (1 - \varepsilon)^L \approx 1 - e^{-L\varepsilon}.
$$

With $$\varepsilon = 0.02$$ and $$L = 50$$: $$1 - e^{-1} \approx 63\%$$. Small risks add up.

It is worse than independent. The model never goes back: every later token is conditioned on the earlier ones, mistakes included. Once it has written a wrong fact, the most likely continuation is one that fits it. Errors tend to snowball rather than get fixed.

**3. Why the model does not know: the objective.**

Pretraining minimizes the cross-entropy between the text distribution and the model $$q$$:

$$
\begin{aligned}
\mathcal{L}(q) &= -\mathbb{E}_{x \sim p_{\text{data}}} \ln q(x)\\
&= H(p_{\text{data}}) + \mathrm{KL}(p_{\text{data}} \,\Vert\, q).
\end{aligned}
$$

It is smallest at $$q = p_{\text{data}}$$. The target is the *shape* of text, not its truth. Text rarely says "I don't know", so the model learns to answer in the shape of an answer, whether or not it has the fact.

**4. Rare facts: the singleton rate.**

Some facts follow patterns: spelling, grammar, a capital asked about a million times. Others are arbitrary, like one person's birthday. Nothing else in the data predicts it; the model can only know it if it saw it, and often enough.

**Good–Turing.** In $$N$$ samples, let $$N_1$$ be the number of things seen exactly once. The chance that the next sample is something never seen before is about

$$
\Pr(\text{new}) \approx \frac{N_1}{N}.
$$

Why: leave one sample out and ask if it was new. It was new exactly when it is a thing seen once. So about $$N_1/N$$ of samples are "new", and the next one should be too.

**The bound.** Kalai, Nachum, Vempala and Zhang ("Why language models hallucinate", 2025) build on this. Roughly: on arbitrary facts, a calibrated base model hallucinates at least as often as the *singleton rate*, the fraction of such facts that appear exactly once in its training data. If $$20\%$$ of birthdays appear once, expect errors on at least about $$20\%$$ of birthday questions.

**Why calibration forces it.** The model has seen "Mira Okafor was born on …" once, or never. A calibrated model must then spread its probability over plausible dates, as in the figure's *Rare fact*. Sampling one of them is a hallucination. The only escape is mass on "I don't know", and the objective in section 3 does not pay for that.

**5. Generating is harder than checking.**

The same paper links generation to a yes/no question: "Is this answer valid?" (they call it Is-It-Valid). A model that only ever generated valid answers would also tell valid from invalid. Turning that around, roughly:

$$
\text{generation error} \;\gtrsim\; 2 \times \text{yes/no error}.
$$

So whatever makes the yes/no question hard (no pattern, too little data, a weak model) shows up at least about twice as often as errors when the model writes freely.

**6. Tests reward guessing.**

Most benchmarks score $$1$$ for right, $$0$$ for wrong, and $$0$$ for "I don't know". Suppose the model thinks its answer is right with probability $$p$$. Then guessing scores $$p > 0$$ on average and abstaining scores $$0$$. Guessing always wins, so tuning a model to such scores teaches it to bluff.

**A fix: state a confidence target $$t$$.** Score $$+1$$ for right, $$0$$ for "I don't know", and $$-\frac{t}{1-t}$$ for wrong. Then

$$
\mathbb{E}[\text{answer}] = p - (1-p)\frac{t}{1-t},
$$

which is positive exactly when $$p > t$$:

$$
p(1-t) > (1-p)\,t \iff p > t.
$$

With $$t = 0.75$$ a wrong answer costs $$3$$ points, and the best policy is "answer only when more than $$75\%$$ sure".

**7. Calibration and temperature.**

A model is *calibrated* if, among the answers it gives with confidence $$0.7$$, about $$70\%$$ are right. The rule in section 6 only works with calibrated $$p$$.

- Temperature changes confidence without changing the ranking. That is why it is the standard way to calibrate: fit one $$T$$ on held-out data ("temperature scaling", Guo et al., 2017).
- The GPT-4 technical report (OpenAI, 2023) found the pretrained model well calibrated, and the model after post-training less so.

So read confidence at a calibrated temperature (for a base model, $$T = 1$$), not at the sampling temperature. At $$T \to 0$$ every answer looks $$100\%$$ sure, as section 1 showed.

**8. Detecting it with entropy.**

Ask the same question several times at $$T > 0$$. If the model knows, the answers agree. If it does not, they scatter.

Farquhar et al. (Nature, 2024) group the sampled answers by meaning and compute the entropy over the groups, the *semantic entropy*. "Canberra" and "It's Canberra" count as one answer. High semantic entropy flags likely confabulations. Here heat is used on purpose: it exposes the doubt that cooling hides.

**What helps.**

- Put the fact in the context (retrieval), so the model copies instead of recalling.
- Use low $$T$$ for factual answers, but remember it only helps when the model's top answer is right.
- Allow and reward "I don't know", with a stated target $$t$$.
- Check: sample several answers and compare, or verify each claim separately.

**The figure.** Left: candidate answers at temperature $$T$$, the true one in blue; the dashed line is the target $$t$$, and the line below says what the model would do. Right: $$1 - p_c(T)$$ (dashed, one answer) and $$1 - p_c(T)^L$$ (solid, $$L$$ facts this hard), against $$T$$.

- *Known fact*: cooling drives both curves to $$0$$.
- *Rare fact*: no $$T$$ helps. Cooling makes the model confidently wrong; only "I don't know" is right.

The name, the dates and the logits are made up.
