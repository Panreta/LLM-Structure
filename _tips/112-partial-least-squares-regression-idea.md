---
title: "Partial least squares regression idea"
topic: "Miscellaneous"
order: 112
type: image
file: "assets/tips/112.png"
note: "Describes PLS regression: extract paired components t1 from the inputs and u1 from the outputs with maximal correlation, regress on them, and repeat until accurate."
source: "CSDN blog qq_29831163 (watermark)"
---

*Translated from a short passage (a screenshot of a blog post).*

Consider modelling $$p$$ dependent variables $$y_1, y_2, \dots, y_p$$ on $$m$$ independent variables $$x_1, x_2, \dots, x_m$$.

The basic method of partial least squares (PLS) regression:

1. From the independent variables, extract a first component $$t_1$$. It is a linear combination of $$x_1, \dots, x_m$$ and carries as much of the variation in the original $$x$$ variables as possible.
2. At the same time, extract a first component $$u_1$$ from the dependent variables.
3. Choose them so that the correlation between $$t_1$$ and $$u_1$$ is as large as possible.
4. Regress the dependent variables $$y_1, \dots, y_p$$ on $$t_1$$. If the regression is accurate enough, stop.
5. Otherwise extract a second pair of components, and so on, until the accuracy is satisfactory.

If in the end $$r$$ components $$t_1, t_2, \dots, t_r$$ are extracted from the $$x$$ variables, PLS fits the regression of $$y_1, \dots, y_p$$ on $$t_1, \dots, t_r$$. Since each $$t_k$$ is a linear combination of the $$x$$'s, this is then rewritten as a regression of $$y_1, \dots, y_p$$ on the original variables. That is the partial least squares regression equation.
