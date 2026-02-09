# TF-IDF (Term Frequency-Inverse Document Frequency)

## Description
TF-IDF is a statistical measure used to evaluate the importance of a word to a document in a collection or corpus. It attenuates the impact of words that occur frequently in the entire corpus (like "the", "is") and boosts the impact of words that are rare and specific to the document.

## Definition
The TF-IDF score for a term $t$ in a document $d$ from a corpus $D$ is the product of two weights:
$$\text{TF-IDF}(t, d, D) = \text{TF}(t, d) \times \text{IDF}(t, D)$$

### Components:
- **Term Frequency (TF):** High if the term appears many times in the document.
  $$\text{TF}(t, d) = \frac{\text{count}(t, d)}{\text{total tokens in } d}$$
- **Inverse Document Frequency (IDF):** High if the term appears in few documents in the corpus.
  $$\text{IDF}(t, D) = \log\left(\frac{N}{|\{d \in D : t \in d\}|}\right)$$
  where $N$ is the total number of documents.

## Exercises

### Exercise 1: Theory (Easy)
**Question:** If a word appears in every single document in a large corpus, what will be its IDF score (approximately)?
**Answer:** It will be 0 (since $\log(N/N) = \log(1) = 0$). This effectively cancels out the word's importance regardless of its frequency in a specific document.

### Exercise 2: Coding (Medium)
**Task:** Use `TfidfVectorizer` to transform a small corpus. Compare the top weighted words for each document.

```python
from sklearn.feature_extraction.text import TfidfVectorizer

corpus = [
    'The cat sat on the mat.',
    'The dog sat on the rug.',
    'The cat and the dog are friends.'
]

vectorizer = TfidfVectorizer()
tfidf_matrix = vectorizer.fit_transform(corpus)

feature_names = vectorizer.get_feature_names_out()
for i, row in enumerate(tfidf_matrix.toarray()):
    print(f"Document {i} top words:")
    # Sort indices by tf-idf score
    top_indices = row.argsort()[::-1]
    for idx in top_indices[:2]:
        print(f"  {feature_names[idx]}: {row[idx]:.4f}")
```

### Exercise 3: Theory (Hard)
**Question:** Why is the raw count of a word not sufficient for document similarity tasks, and how does TF-IDF improve over Bag of Words?
**Answer:** Raw counts (BoW) are biased towards common words that carry little meaning. Documents might appear similar just because they both use "the" and "and" frequently. TF-IDF penalizes these common words and rewards rare words (like "photosynthesis" or "arbitrage"), which are much more informative for determining what a document is actually about.

## Sources

