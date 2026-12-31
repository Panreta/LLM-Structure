---
title: "Euclidean algorithm for GCD"
topic: "Miscellaneous"
order: 109
type: notes
note: "Gives the Python loop a, b = b, a % b for gcd and links its termination to Bezout's identity."
---

# GCD (Euclidean algorithm)

```python
def gcd(a, b):
    while b:
        a, b = b, a % b
    return a
```

WLOG, set $$a>b$$. If $$a<b$$, the first step `a, b = b, a % b` gives `b, a`, so the order swaps itself.

Then: $$a=bk_1+r_1,\ b=r_1k_2+r_2,\ \ldots$$ Bézout's theorem can show that there exist $$r_n,r_{n+1}$$ and $$u,v\in\mathbb{Z}$$ such that

$$ur_n+vr_{n+1}=1.$$

This is also when the algorithm converges.
