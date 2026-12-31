---
title: "SVM: RBF classifier demo"
topic: "Machine learning"
order: 104
type: code
note: "Python script that trains one RBF-kernel SVM (gamma=3) on two noisy clouds around a parabola, shows the training data, and prints test accuracy."
---

It trains one RBF-kernel SVM (scikit-learn, $$\gamma=3$$) on two noisy point clouds above and below the parabola $$y=2+3x+x^{2}$$, shows the training data, and prints the accuracy on a fresh test set.

```python
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn import svm
from sklearn.metrics import accuracy_score

def hyperplane(n):
    x1 = -5 + 10 * np.random.rand(n)
    y1 = 2 + 3 * x1 + 1 * x1 ** 2 #positive hyperplane
    return x1,y1


def sVm(n):
    for i in range(n):
        # generate data
        np.random.seed(0) #test 0-9 the accuracy doesn't change
        n = 200
        x1,y1 = hyperplane(n)
        y1 = y1 + 10 * np.random.rand(n)#add bias
        x2,y2 = hyperplane(n)
        y2 = y2 - 10 * np.random.rand(n)
        

        X_train = np.concatenate([np.column_stack((x1, y1)), np.column_stack((x2, y2))])#shape (400, 2)
        y_train = np.array([0] * n + [1] * n)# [0...0,1...1]
      
        # visualize the training data
        plt.scatter(X_train[:, 0], X_train[:, 1], c=y_train, cmap=plt.cm.Paired)#generate 400 points, c gives the diiiferent color
        plt.title('Training Data')
        plt.show()
        plt.figure
        

        # create the SVM classifier and train it
        svc_model = svm.SVC(kernel='rbf', gamma=3)#how to adjust gamma to increase the accuracy,rbf is Gauss Kernel function
        svc_model.fit(X_train, y_train)

        # generate test data
        x1t = -5 + 10 * np.random.rand(n)
        y1t = 2 + 3 * x1t + 1 * x1t ** 2 + 10 * np.random.rand(n)
        x2t = -5 + 10 * np.random.rand(n)
        y2t = 2 + 3 * x2t + 1 * x2t ** 2 - 10 * np.random.rand(n)

        X_test = np.concatenate([np.column_stack((x1t, y1t)), np.column_stack((x2t, y2t))])
        y_test = np.array([0] * n + [1] * n)

        # predict and compute the accuracy
        y_pred = svc_model.predict(X_test)
        accuracy = accuracy_score(y_test, y_pred)
        print(f'Accuracy: {accuracy}')

        # # visualize the test data and predictions
        # plt.scatter(X_test[:, 0], X_test[:, 1], c=y_pred, cmap=plt.cm.Paired)
        # plt.title(f'Prediction - Accuracy: {accuracy}')
        # plt.show()

sVm(1)
```
