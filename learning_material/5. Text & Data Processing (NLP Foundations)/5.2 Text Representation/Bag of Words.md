# Bag of Words (BoW)

## Description
The Bag of Words (BoW) model is a simple way of representing text as numerical features. In this model, a text (such as a sentence or a document) is represented as the "bag" (multiset) of its words, disregarding grammar and even word order but keeping multiplicity.

## Definition
Given a vocabulary $V = \{v_1, v_2, \dots, v_m\}$, a document $d$ is represented as a vector $\mathbf{x} \in \mathbb{R}^m$:
$$\mathbf{x} = [f(v_1, d), f(v_2, d), \dots, f(v_m, d)]$$
where $f(v_i, d)$ is the frequency of word $v_i$ in document $d$.

### Steps to create BoW:
1. **Vocabulary Building:** Collect all unique words across all documents in the corpus.
2. **Vectorization:** For each document, count how many times each vocabulary word appears and store it in a vector.

## Exercises

### Exercise 1: Theory (Easy)
**Question:** Given the vocabulary `{"cat", "dog", "sat", "mat"}`, what is the BoW vector for the sentence "The cat sat on the mat"?
**Answer:** `[1, 0, 1, 1]` (Assuming we only count words present in the vocabulary).

### Exercise 2: Coding (Medium)
**Task:** Use `scikit-learn` to create a BoW model for a small corpus of sentences.

```python
from sklearn.feature_extraction.text import CountVectorizer

corpus = [
    'This is the first document.',
    'This document is the second document.',
    'And this is the third one.',
    'Is this the first document?',
]

vectorizer = CountVectorizer()
X = vectorizer.fit_transform(corpus)

print("Vocabulary:", vectorizer.get_feature_names_out())
print("BoW Array:\n", X.toarray())
```

### Exercise 3: Theory (Hard)
**Question:** What are the two biggest disadvantages of the Bag of Words model?
**Answer:**
1. **Loss of Semantic Meaning/Order:** It completely ignores the order of words and the context (e.g., "not bad" and "bad not" result in the same vector).
2. **Sparsity:** As the vocabulary size grows (tens of thousands of words), the resulting vectors become extremely sparse (mostly zeros), which can be computationally inefficient.

## Sources

