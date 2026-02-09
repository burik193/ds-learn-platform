# Techniques

Dimensionality reduction techniques are essential for simplifying high-dimensional datasets while retaining their most important characteristics. This page covers five widely used algorithms.

## Principal Component Analysis (PCA)

### Description
PCA is a linear technique that transforms variables into a new set of orthogonal (uncorrelated) variables called principal components.

### Definition
Find the eigenvectors and eigenvalues of the covariance matrix $\Sigma = \frac{1}{n-1}X^T X$ (assuming $X$ is centered). The principal components are the eigenvectors sorted by the magnitude of their eigenvalues.

---

## Singular Value Decomposition (SVD)

### Description
SVD is a matrix factorization technique that decomposes a matrix into three other matrices. It is the underlying engine for PCA and is especially useful for sparse matrices.

### Definition
$A = U \Sigma V^T$, where $U$ and $V$ are orthogonal matrices and $\Sigma$ is a diagonal matrix of singular values.

---

## t-Distributed Stochastic Neighbor Embedding (t-SNE)

### Description
t-SNE is a non-linear technique specifically designed for high-dimensional data visualization. It excels at preserving local structures.

### Definition
It minimizes the Kullback-Leibler divergence between a joint probability distribution in the high-dimensional space and a joint probability distribution in the low-dimensional space (using a Student's t-distribution for the latter).

---

## Uniform Manifold Approximation and Projection (UMAP)

### Description
UMAP is a modern non-linear dimensionality reduction technique founded on Riemannian geometry and algebraic topology. It is generally faster than t-SNE and better at preserving global structure.

### Definition
It constructs a fuzzy simplicial set representation of the data's manifold and then optimizes the low-dimensional layout to have a similar topological structure.

---

## Isomap

### Description
Isomap (Isometric Mapping) is a non-linear technique that extends PCA by incorporating the geodesic distances between points.

### Definition
1. Determine the neighbors of each point.
2. Construct a neighborhood graph.
3. Compute shortest paths between all nodes (geodesic distances).
4. Apply Classical MDS to the matrix of geodesic distances.

---

## Exercises

### Exercise 1: Theory (Easy)
**Question:** What is the main difference between PCA and t-SNE in terms of the structure they try to preserve?
**Answer:** PCA is a linear method that seeks to preserve the global variance of the dataset. t-SNE is a non-linear method that focuses on preserving local neighborhoods (topology), making it better for identifying small clusters.

### Exercise 2: Coding (Medium)
**Task:** Use `TruncatedSVD` on a sparse matrix. Compare it to `PCA`. Why is `TruncatedSVD` often preferred for text data (TF-IDF matrices)?

```python
from sklearn.decomposition import TruncatedSVD, PCA
from scipy.sparse import csr_matrix
import numpy as np

# Create a sparse matrix
X_sparse = csr_matrix([[1, 0, 0, 1], [0, 1, 1, 0], [1, 1, 0, 0]], dtype=float)

# TruncatedSVD works directly on sparse matrices
svd = TruncatedSVD(n_components=2)
result_svd = svd.fit_transform(X_sparse)

# PCA requires dense input and might consume too much memory
# result_pca = PCA(n_components=2).fit_transform(X_sparse.toarray())

print("SVD Components:\n", result_svd)
```
**Answer:** PCA requires centering the data, which destroys the sparsity (turns zeros into non-zeros), leading to massive memory usage for large vocabularies. `TruncatedSVD` can operate directly on sparse matrices without centering.

### Exercise 3: Theory (Hard)
**Question:** Explain the "crowding problem" in traditional SNE and how the Student's t-distribution in t-SNE helps solve it.
**Answer:** In high dimensions, the volume of a sphere grows exponentially. When projecting to 2D using a Gaussian distribution, points that are moderately far apart in high-D end up being crushed together in low-D. t-SNE uses a t-distribution (which has heavier tails) in the low-D space, pushing clusters further apart and effectively "creating more room."

## Sources
- [PCA: Mathematical Introduction](https://builtin.com/data-science/step-step-explanation-principal-component-analysis)
- [UMAP Learn Documentation](https://umap-learn.readthedocs.io/en/latest/how_umap_works.html)
- [t-SNE Explained](https://towardsdatascience.com/an-introduction-to-t-sne-with-python-example-5a3a293108d1)
- [Isomap: Global Geometric Framework](https://web.mit.edu/cocosci/isomap/isomap.html)
