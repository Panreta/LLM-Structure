---
title: "Momentum and Nesterov from damped gradient flow"
topic: "Dynamics and optimization"
order: 3
type: pdf
file: "assets/tips/003.pdf"
pages: 2
note: "Starting from gradient flow dx/dt = -∇f(x), it adds a damped second-order term x'' + λx' = -∇f(x) and discretizes it with central differences to get heavy-ball momentum (v_{t+1} = βv_t - α∇f(x_t)), and an implicit midpoint scheme to get Nesterov momentum."
source: "follows Su Jianlin's (kexue.fm) dynamics view of optimizers"
---

