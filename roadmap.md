# 🧠 Data Science Learning Roadmap

*A structured path from fundamentals to applied machine learning & deep learning.*

---

## 1. Statistics (Foundations)

> **What this section is about:**
> Statistics is the backbone of data science. It helps you understand uncertainty, variability, inference, and why models behave the way they do.

### 1.1 Basics of Probability
> **Goal:** Understand how randomness and distributions work.

- **Random variables (categorical, ordinal, continuous)**
  - Types of data and how probability is defined for each.
- **Probability Density Function (PDF)**
  - Describes likelihood for continuous variables.
- **Cumulative Distribution Function (CDF)**
  - Probability that a variable is ≤ a given value.

### 1.2 Descriptive Statistics
> **Goal:** Summarize and describe data numerically and visually.

- **Mean, median, mode**
  - Measures of central tendency.
- **Degrees of freedom**
  - Adjustments when estimating statistics from samples.
- **Standard deviation & corrected standard deviation**
  - Measures of spread.
- **Dispersion**
  - How spread-out data is in general.
- **Confidence & probability intervals**
  - Quantifying uncertainty in estimates.
- **Skewness & kurtosis**
  - Shape of distributions.
- **Percentiles, quantiles, quartiles, IQR**
  - Robust measures of distribution.
- **Boxplots & histograms**
  - Visual summaries of distributions.
- **Robustness & outliers**
  - Sensitivity of statistics to extreme values.

### 1.3 Maximum Likelihood Estimation (MLE)
> **Goal:** Learn how model parameters are estimated from data.

- **Maximum Likelihood Method**
  - Framework behind many ML algorithms (e.g. linear/logistic regression).

### 1.4 Sampling Methods
> **Goal:** Understand how data is collected and why sampling bias matters.

- **Mixture of distributions**
  - Real-world data often combines multiple populations.
- **Random sampling**
  - Baseline unbiased sampling.
- **Stratified sampling**
  - Preserve subgroup proportions.
- **Cluster sampling**
  - Sampling groups instead of individuals.
- **Optimal (Neyman) sampling**
  - Variance-minimizing allocation.
- **Estimating statistics for mixtures**
  - Handling heterogeneous populations.

### 1.5 Scaling Data
> **Goal:** Prepare data so ML algorithms behave correctly.

- **Standardization (z-score)**
  - Mean 0, variance 1.
- **Mean normalization**
  - Scale relative to mean.
- **Effect of non-scaled data on ML models**
  - Distance-based & gradient-based algorithms are sensitive.

### 1.6 Correlation & Dependency
> **Goal:** Measure relationships between variables.

- **Correlation vs causation**
  - Association ≠ cause.
- **Multicollinearity**
  - Highly correlated features cause unstable models.
- **Pearson correlation**
  - Linear relationships.
- **Spearman & Kendall rank correlations**
  - Monotonic, non-linear relationships.
- **Cohen’s kappa**
  - Agreement between categorical variables.

### 1.7 Hypothesis Testing
> **Goal:** Make statistically grounded decisions.

- **Null & alternative hypotheses**
- **Type I & Type II errors**
- **p-value & significance level**
- **Pre-test assumptions**
- **Normality tests**
  - Shapiro–Wilk, KS, Lilliefors, QQ-plots
- **Other distribution tests**
  - D’Agostino’s K², Anderson–Darling
- **Parametric tests**
  - t-test, paired t-test, Welch t-test
- **ANOVA (1-way, 2-way)**
- **Multiple testing correction**
  - Bonferroni, Tukey
- **Chi-square test & contingency tables**

---

## 2. Exploratory Data Analysis (EDA)

> **What this section is about:**
> Understanding your data before modeling. Most real ML problems fail here, not in model choice.

- **Purpose of EDA**
  - Detect patterns, issues, assumptions.
- **Types of analysis in EDA**
  - Univariate, bivariate, multivariate.
- **Types of features**
  - Numerical, categorical, ordinal, datetime.
- **Anomaly detection (univariate)**
  - Outliers, extreme values.
- **Detecting data gaps**
  - Missing time ranges, incomplete records.
- **Visualization techniques**
  - Plots as diagnostic tools.
- **Correlation coefficients**
  - Feature relationships.
- **Co-occurrence analysis**
  - Frequency of feature combinations.
- **Visualization of co-occurrences**
  - Heatmaps, networks.

---

## 3. Data Preparation

> **What this section is about:**
> Turning messy raw data into model-ready input.

- **Why data preparation is needed**
  - Garbage in → garbage out.
- **Handling missing values**
  - Deletion, imputation, model-based.
- **Scaling: when & why**
  - Required for many ML algorithms.
- **Categorical feature preparation**
  - One-Hot Encoding
  - Label Encoding
  - Target encoding
  - Mean encoding
  - Hash trick
- **Pipelines**
  - Reproducibility & leakage prevention.
- **Combining preprocessing steps**
  - End-to-end workflows.

---

## 4. Dimensionality Reduction

> **What this section is about:**
> Reducing feature space while preserving information.

- **Why dimensionality reduction is needed**
- **Comparison of methods**
  - Linear vs non-linear, interpretability.
- **Techniques**
  - PCA
  - Truncated SVD
  - t-SNE
  - UMAP
  - Isomap
- **Explained & cumulative variance**

---

## 5. Text & Data Processing (NLP Foundations)

> **What this section is about:**
> Working with non-tabular, unstructured data.

### 5.1 Text Preprocessing
- **Tokenization**
- **Lemmatization**
- **Stemming**
- **Stop-word removal**

### 5.2 Text Representation
- **Bag of Words**
- **TF-IDF**
- **Dense vector representations**

### 5.3 Typical NLP Tasks
- **Sentiment Analysis**
- **Topic Modeling**
- **Named Entity Recognition**
- **Part-of-Speech tagging**

---

## 6. Core Machine Learning Concepts

> **What this section is about:**
> Universal ML principles that apply to all models.

- **Train / test split**
- **Cross-validation**
  - Simple, Stratified, Time-series
- **Optimization**
  - Gradient Descent
  - Stochastic GD
  - Laplacian intuition
  - Loss function vs quality metric
- **Model validation**
  - Bias–variance tradeoff
  - Overfitting & underfitting
  - Baseline models
- **Hyperparameters**
  - What they are & how to tune them.

---

## 7. Regression

> **What this section is about:**
> Predicting continuous values.

### 7.1 Regression Models
- **Linear regression**
- **Polynomial regression**
- **Quantile regression (good to know)**

### 7.2 Regularized Regression
- **Ridge**
  - L2, probabilistic interpretation.
- **Lasso**
  - L1, feature selection.
- **Elastic Net**

### 7.3 Other Algorithms
- **KNN**
- **Tree-based models**
  - Random Forest, LightGBM, XGBoost, CatBoost
- **Support Vector Regression**

### 7.4 Residual Analysis
- **Diagnosing model assumptions and errors.**

### 7.5 Metrics
- **MAE**
- **MSE**
- **RMSE**
- **R² / Adjusted R²**
- **MAPE / SMAPE**

---

## 8. Classification

> **What this section is about:**
> Predicting discrete labels.

### 8.1 Problem Types
- **Binary classification**
- **Multiclass classification**
- **Multilabel classification**

### 8.2 Class Imbalance
- **What it is & why it matters**
- **Weights**
- **Upsampling**
- **Downsampling**
- **Validation under imbalance**

### 8.3 Algorithms
- **Logistic regression**
  - Sigmoid, decision boundary.
- **KNN**
- **Support Vector Machines**
  - Margin, kernels, gamma.
- **Naive Bayes**
  - Bayesian vs deterministic.
- **LDA / QDA**
  - Shrinkage as regularization.
- **Gradient Boosting**
  - Weak learners, trees.
- **Random Forest**
- **Ensembling strategies**

### 8.4 Metrics
- **Confusion matrix**
- **Accuracy**
- **Precision / Recall**
- **F1-score**
- **Cross-entropy**
- **ROC / PR curves**
- **ROC-AUC**
- **Micro / macro averaging**

---

## 9. Clustering

> **What this section is about:**
> Discovering structure without labels.

- **Why clustering is useful**
- **Algorithms**
  - K-Means
  - DBSCAN
  - Hierarchical clustering (Linkage methods, Dendrograms)
- **Metrics**
  - Silhouette score
  - Inertia

---

## 10. Outlier Detection

> **What this section is about:**
> Identifying abnormal or rare observations.

- **Mahalanobis vs Euclidean distance**
- **LOF (Local Outlier Factor)**
- **Reachability distance**
- **Local reachability density**
- **Isolation Forest**
- **One-Class SVM**

---

## 11. Semi-Supervised Learning

> **What this section is about:**
> Learning from partially labeled data.

---

## 12. Time Series Analysis

> **What this section is about:**
> Modeling data indexed by time.

- **Data types**
  - Cross-sectional, time series, panel.
- **Decomposition**
  - Trend, seasonality, cycles, noise.
- **Additive vs multiplicative models**
- **Time series statistics**
  - Autocorrelation
  - Stationarity
  - Making series stationary
- **Smoothing**
  - MA, exponential smoothing.
- **ARIMA (conceptual understanding)**
- **Time-series validation**
- **Feature extraction**
- **Linear regression for time series**

---

## 13. Neural Networks & Deep Learning (Optional A1–A2)

> **What this section is about:**
> Representation learning & non-linear modeling at scale.

### 13.1 MLP Architecture
- **Layers**
- **Activation functions**
  - ReLU, Leaky ReLU, Sigmoid, Tanh, Linear
- **Softmax**

### 13.2 Training Neural Networks
- **Forward propagation**
- **Backpropagation**
- **Chain rule**
- **Batch / mini-batch training**

### 13.3 Regularization
- **L1 / L2**
- **Dropout**
- **Early stopping**

### 13.4 Optimization
- **Gradient descent variants**
- **Learning rate & schedules**
- **Batch size**
- **Input normalization**
- **Batch normalization**
- **Weight initialization**

---

## 14. Computer Vision

> **What this section is about:**
> Learning from images.

- **Convolutions (single & multi-channel)**
- **Padding & stride**
- **Pooling**
- **Dilated convolution**
- **Why CNNs outperform fully connected NNs**
- **Data augmentation techniques**

---

## 15. NLP with Deep Learning

> **What this section is about:**
> Learning representations for language.

- **Word embeddings**
  - Count-based vs Prediction-based
  - Word2Vec
  - FastText
  - GloVe
- **RNN / LSTM**

---

## 16. Recommender Systems

> **What this section is about:**
> Personalized prediction & ranking.

### Novice
- **Metadata-based**
- **Matrix factorization**
- **User-based vs item-based**
- **Metrics**
  - MAP@k, Precision@k, Recall@k

### Intermediate
- **Content-based recommenders**
- **Ranking metrics**
  - NDCG@k, diversity, novelty, serendipity
- **Post-processing**
- **Re-rankers (pair-wise, list-wise)**

### Expert
- **3+ hands-on projects**
- **Deep learning recommenders**
- **Hybrid systems**
- **Reinforcement learning in RecSys**
- **Factorization machines**
- **Frameworks**

---

## 17. Engineering Skills

> **What this section is about:**
> Making your work usable, reproducible, and deployable.

- **Git**
- **Command line**
- **Unix-like OS**
- **Docker**
- **Python environments**
- **Other programming languages**
- **SQL / NoSQL databases**