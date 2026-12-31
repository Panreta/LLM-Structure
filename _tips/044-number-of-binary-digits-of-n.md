---
title: "Number of binary digits of n"
topic: "Analysis tricks"
order: 44
type: notes
note: "Shows that if n = sum a_i 2^{i-1} with leading bit a_m = 1 then n/2^m = 1 + eps with eps < 1, so the top bit index is floor(log2 n)."
---

$$n=\sum_{i=1}^{m}a_{i}2^{i-1}\ \Rightarrow\ \frac{n}{2^{m}}=a_{m}+\varepsilon,$$

where

$$\varepsilon=\frac{\sum_{i=1}^{m-1}a_{i}\times2^{i-1}}{2^{m}}\leqslant\frac{2^{m}-1}{2^{m}}<1.$$

OBS: $$a_{m}=1$$; otherwise $$n=\sum_{i=1}^{l}a_{i}2^{i-1}$$, if $$a_{m},a_{m-1},\ldots,a_{l+1}$$ are all $$0$$.

$$\Rightarrow\ \frac{n}{2^{m}}=1+\varepsilon\ \Rightarrow\ m=\left\lfloor \log_{2}(n)\right\rfloor .$$
