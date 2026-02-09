# Explained & cumulative variance

## Description
When performing Principal Component Analysis (PCA), it is crucial to understand how much information (variance) is retained in the reduced feature space. Explained variance metrics help us decide the optimal number of components to keep.

## Definition

### Explained Variance Ratio
The fraction of the total variance that is captured by each principal component. It is calculated as:
$$\text{Explained Variance Ratio}(PC_i) = \frac{\lambda_i}{\sum_{j=1}^D \lambda_j}$$
where $\lambda_i$ is the eigenvalue of the $i$-th principal component.

### Cumulative Explained Variance
The sum of the explained variance ratios of the first $k$ components. It tells us the total variance captured if we reduce the data to $k$ dimensions.

### Selecting the Number of Components
1. **The Elbow Method (Scree Plot):** Plot the explained variance (or eigenvalues) against the component number. Look for the "elbow" where the variance explained by additional components drops off significantly.
2. **Variance Threshold:** Keep enough components to explain a fixed percentage (e.g., 90% or 95%) of the total variance.
3. **Kaiser Rule:** Keep components with eigenvalues greater than 1 (only applicable to standardized data).

## Exercises

### Exercise 1: Theory (Easy)
**Question:** If the first three principal components of a dataset have explained variance ratios of 0.45, 0.30, and 0.15 respectively, what is the cumulative variance explained by the first two components?
**Answer:** $0.45 + 0.30 = 0.75$ (or 75%).

### Exercise 2: Coding (Medium)
**Task:** Perform PCA on the `iris` dataset. Create a scree plot showing both individual and cumulative explained variance. How many components are needed to capture 95% of the variance?

```python
import numpy as np
import matplotlib.pyplot as plt
from sklearn.decomposition import PCA
from sklearn.datasets import load_iris

data = load_iris()
X = data.data

pca = PCA().fit(X)
exp_var = pca.explained_variance_ratio_
cum_var = np.cumsum(exp_var)

plt.figure(figsize=(10, 6))
plt.bar(range(1, 5), exp_var, alpha=0.5, align='center', label='Individual explained variance')
plt.step(range(1, 5), cum_var, where='mid', label='Cumulative explained variance')
plt.ylabel('Explained variance ratio')
plt.xlabel('Principal component index')
plt.legend(loc='best')
plt.axhline(y=0.95, color='r', linestyle='--', label='95% Threshold')
plt.tight_layout()
plt.show()

# Find components for 95%
n_95 = np.argmax(cum_var >= 0.95) + 1
print(f"Number of components to explain 95% variance: {n_95}")
```

### Exercise 3: Theory (Hard)
**Question:** Why is it necessary to standardize features (mean=0, variance=1) before calculating explained variance in PCA?
**Answer:** PCA seeks to maximize variance. If features are on different scales (e.g., one in meters and another in millimeters), the feature with the larger absolute variance will dominate the principal components, regardless of its actual importance in explaining the data structure. Standardizing ensures all features contribute equally.

## Sources
- [Scikit-learn: PCA Explained Variance Ratio](https://scikit-learn.org/stable/modules/generated/sklearn.decomposition.PCA.html)
- [Statistics By Jim: Interpreting PCA Results](https://statisticsbyjim.com/anova/principal-component-analysis/)
- [Towards Data Science: Explained Variance Clearly Explained](https://towardsdatascience.com/explained-variance-clearly-explained-229ef46a5371)
- [YouTube: StatQuest - PCA Principle Component Analysis](https://www.youtube.com/watch?v=FgakZw6K1QQ)
