---
title: "Softmax, sigmoid and ReLU as smoothings"
topic: "Machine learning"
order: 100
type: notes
note: "Entropy-regularized argmax over the simplex gives softmax (one-hot as beta goes to 0), two-class softmax is a sigmoid, and ReLU is the k-to-infinity limit of log(1+e^{kx})/k whose derivative is a sigmoid."
---

# Relation between activation functions

In a neural network, we are estimating the "activation process" of a neuron. When it receives the signal, the state becomes 1, otherwise 0. So the final vector we get for $$n$$ receivers is a one-hot vector.

If we want to estimate this process in a smooth way, in other words, we want to take derivatives through this process, this is the optimization problem we face: choose a good probability distribution to maximize

$$w^{*}=\operatorname*{argmax}_{w\in\Delta^{K}}\left\{\langle w,y\rangle\right\},$$

where $$y$$ are the scores of the neurons.

To change this into a convex problem, since we want to do gradient descent, we can add a regularizer:

$$
\begin{aligned}
w^{*}=\operatorname*{argmax}_{w\in\Delta^{K}}\Big\{&\langle w,y\rangle\\
&-\beta\sum_{i\in[K]}w_i\ln(w_i)\Big\},
\end{aligned}
$$

which we can solve by KKT:

$$
\begin{aligned}
w_i^{*}&=\frac{\exp\left(\frac{y_i}{\beta}\right)}{\sum_{j\in[K]}\exp\left(\frac{y_j}{\beta}\right)}\\
&=\frac{1}{\sum_{j\in[K]}\exp\left(\frac{y_j-y_i}{\beta}\right)}.
\end{aligned}
$$

As $$\beta\to0$$, $$w^{*}\to e_{i^{*}}$$.

So adding the regularizer is just a way to turn this problem into a continuous approximation, by softmax.

For a 2-class problem,

$$
\begin{aligned}
\mathrm{Softmax}(x)&=\frac{e^{x_1}}{e^{x_1}+e^{x_2}}\\
&=\frac{1}{1+\exp(x_2-x_1)}=\sigma(x_2-x_1).
\end{aligned}
$$

(As written in the original; with $$\sigma(z)=\frac{1}{1+e^{-z}}$$ the last expression equals $$\sigma(x_1-x_2)$$.)

Then we talk about ReLU, which may not look so obviously like either sigmoid or softmax, but if you not only see, but observe, you will find:

$$\mathrm{ReLU}(x)=\max\{0,x\}=\lim_{k\to+\infty}\frac{\log\left(e^{kx}+1\right)}{k},$$

$$
\begin{aligned}
\left(\frac{\log\left(e^{kx}+1\right)}{k}\right)'&=\frac1k\times\frac{1}{e^{kx}+1}\times e^{kx}\times k\\
&=\frac{1}{1+e^{-kx}}=\mathrm{sigmoid}(x),
\end{aligned}
$$

(the original writes $$\mathrm{sigmoid}(x)$$; strictly it is $$\mathrm{sigmoid}(kx)$$), where ReLU in this sense can be treated as the accumulation of the signal. We say accumulation because here an integral connects sigmoid and ReLU. Notwithstanding, if we take $$k=1$$, we get the smoothed ReLU.
