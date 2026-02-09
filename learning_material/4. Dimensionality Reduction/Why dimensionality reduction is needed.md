# Why dimensionality reduction is needed

## Description
Dimensionality reduction is the process of reducing the number of random variables under consideration by obtaining a set of principal variables. It is essential for handling the "Curse of Dimensionality," which refers to various phenomena that arise when analyzing and organizing data in high-dimensional spaces that do not occur in low-dimensional settings such as the three-dimensional physical space of everyday experience.

## Definition
Mathematically, dimensionality reduction is a mapping from a high-dimensional space $\mathbb{R}^D$ to a lower-dimensional space $\mathbb{R}^d$ (where $d < D$) such that some properties of the original data are preserved.
- **Feature Selection:** Selecting a subset of the original variables.
- **Feature Extraction:** Transforming the data from the high-dimensional space to a space of fewer dimensions.

### The Curse of Dimensionality
As the dimensionality increases:
1. **Data Sparsity:** The volume of the space increases so fast that the available data becomes sparse. This sparsity is problematic for any method that requires statistical significance.
2. **Distance Concentration:** In high-dimensional spaces, the ratio between the nearest and farthest points approaches 1, meaning the concept of "proximity" or "distance" (like Euclidean distance) becomes less meaningful.

## Exercises

### Exercise 1: Theory (Easy)
**Question:** Explain the term "Curse of Dimensionality" and list three main problems it causes in machine learning models.
**Answer:** The "Curse of Dimensionality" refers to the difficulties encountered when working with high-dimensional data. Problems include:
- **Overfitting:** Models become too complex and capture noise.
- **Computational Cost:** Increased memory and processing power requirements.
- **Data Sparsity:** Harder to find patterns due to "lost" data in vast space.

### Exercise 2: Coding (Medium)
**Task:** Generate a dataset with 2 features and another with 100 features. Calculate the average Euclidean distance between random pairs of points in both datasets. Normalize the distances by the maximum distance found in each dataset. What do you observe?

```python
import numpy as np
import matplotlib.pyplot as plt
from sklearn.metrics.pairwise import euclidean_distances

def compare_distances(dims):
    n_samples = 500
    data = np.random.rand(n_samples, dims)
    distances = euclidean_distances(data).flatten()
    # Exclude 0 distance (self-pairs)
    distances = distances[distances > 0]
    return distances / np.max(distances)

dist_2d = compare_distances(2)
dist_100d = compare_distances(100)

plt.hist(dist_2d, bins=50, alpha=0.5, label='2D')
plt.hist(dist_100d, bins=50, alpha=0.5, label='100D')
plt.legend()
plt.title("Distance Concentration in High Dimensions")
plt.show()
```

### Exercise 3: Theory (Hard)
**Question:** Prove that if we have $N$ points uniformly distributed in a $D$-dimensional unit hypercube, the distance of the closest point to the origin approaches 1 as $D \to \infty$.
**Hint:** Consider the volume of a hyperball of radius $r$ inside the hypercube.

## Sources
- [Wikipedia: Curse of Dimensionality](https://en.wikipedia.org/wiki/Curse_of_dimensionality)
- [Scikit-learn: Dimensionality Reduction Documentation](https://scikit-learn.org/stable/modules/decomposition.html)
- [Towards Data Science: The Curse of Dimensionality](https://towardsdatascience.com/the-curse-of-dimensionality-50dc6e49aa12)
- [Applied AI Course: Why Dimensionality Reduction?](https://www.appliedaicourse.com/lecture/11/why-dimensionality-reduction-is-important)
