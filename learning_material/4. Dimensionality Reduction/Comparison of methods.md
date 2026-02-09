# Comparison of methods

## Description
Dimensionality reduction methods can be broadly categorized into linear and non-linear techniques. Linear methods find a new coordinate system that is a linear combination of the original features, while non-linear methods (also known as manifold learning) attempt to preserve the local topology of the data.

## Definition

### Comparison Table

| Method | Type | Preservation | Best For |
| :--- | :--- | :--- | :--- |
| **PCA** | Linear | Global Variance | General reduction, noise removal |
| **SVD** | Linear | Matrix Approximation | Sparse data, NLP (LSA) |
| **LDA** | Linear | Class Separability | Supervised reduction, Classification |
| **t-SNE** | Non-Linear | Local Structure | Visualization in 2D or 3D |
| **UMAP** | Non-Linear | Local & Global | Visualization, Speed, Scaling |
| **Isomap** | Non-Linear | Geodesic Distance | Manifolds where distances matter |

### Key Concepts
- **Linear vs. Non-Linear:** Linear models are faster and more interpretable but might miss complex patterns (like a swiss roll). Non-linear models can capture complex manifolds but are often computationally expensive and sensitive to hyperparameters.
- **Global vs. Local:** Global methods (PCA) try to preserve the overall structure of the data. Local methods (t-SNE) focus on keeping neighbors close to each other in the reduced space.

## Exercises

### Exercise 1: Theory (Easy)
**Question:** Which dimensionality reduction technique would you choose if you wanted to maximize the searability between different classes in a supervised dataset?
**Answer:** Linear Discriminant Analysis (LDA). Unlike PCA, LDA is supervised and focuses on maximizing the ratio of between-class variance to within-class variance.

### Exercise 2: Coding (Medium)
**Task:** Compare PCA and t-SNE on the MNIST dataset (or a smaller version like `sklearn.datasets.load_digits`). Plot the results side-by-side. What do you notice about the clustering?

```python
from sklearn.datasets import load_digits
from sklearn.decomposition import PCA
from sklearn.manifold import TSNE
import matplotlib.pyplot as plt

digits = load_digits()
X, y = digits.data, digits.target

# PCA
pca = PCA(n_components=2)
X_pca = pca.fit_transform(X)

# t-SNE
tsne = TSNE(n_components=2, random_state=42)
X_tsne = tsne.fit_transform(X)

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 5))
ax1.scatter(X_pca[:, 0], X_pca[:, 1], c=y, cmap='tab10', alpha=0.6)
ax1.set_title("PCA")
ax2.scatter(X_tsne[:, 0], X_tsne[:, 1], c=y, cmap='tab10', alpha=0.6)
ax2.set_title("t-SNE")
plt.show()
```

### Exercise 3: Theory (Hard)
**Question:** Explain the trade-off between preservation of local vs. global structure. Why does t-SNE often fail to preserve the relative distances between clusters that are far apart?
**Answer:** t-SNE focuses on local neighbors using a probability-based approach (Student's t-distribution) in the low-dimensional space. Because it optimizes a divergence that penalizes local mismatches heavily, the "macro" or "global" structure (distances between distant clusters) becomes essentially arbitrary or distorted.

## Sources

