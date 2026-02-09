# Dense Vector Representations (Word Embeddings)

## Description
Dense vector representations, commonly known as Word Embeddings, map words to continuous vector spaces where the geometric distance between vectors correlates with the semantic similarity between the corresponding words. Unlike BoW or TF-IDF, which are high-dimensional and sparse, embeddings are low-dimensional (e.g., 50–300 dimensions) and dense.

## Definition
A word embedding is a learned representation for text where words that have the same meaning have a similar representation.
$$\text{embedding} : V \to \mathbb{R}^k$$
where $k \ll |V|$.

### Key Algorithms:
- **Word2Vec (Google, 2013):** Uses a shallow neural network (Skip-gram or CBOW) to learn embeddings.
- **GloVe (Stanford, 2014):** Global Vectors for Word Representation, based on matrix factorization of word co-occurrence counts.
- **FastText (Facebook, 2016):** Extends Word2Vec by treating words as bags of character n-grams, allowing it to handle OOV words.

## Exercises

### Exercise 1: Theory (Easy)
**Question:** In an embedding space, would you expect the vector for "king" to be closer to "queen" or to "apple"?
**Answer:** "queen", because they share a semantic context (royalty, gendered counterparts).

### Exercise 2: Coding (Medium)
**Task:** Use a pre-trained `Gensim` model (or a simpler library like `TextBlob` or `spaCy`) to find the similarity between "cat" and "dog" vs. "cat" and "car".

```python
import spacy

# Load a medium model that contains vectors
# python -m spacy download en_core_web_md
nlp = spacy.load("en_core_web_md")

tokens = nlp("cat dog car")

for token1 in tokens:
    for token2 in tokens:
        print(f"{token1.text} vs {token2.text}: {token1.similarity(token2):.4f}")
```

### Exercise 3: Theory (Hard)
**Question:** Explain the famously cited analogy "King - Man + Woman = Queen" in the context of Word2Vec. What does this tell us about the learned vector space?
**Answer:** This indicates that the embedding space captures **relational properties** as linear offsets. The vector difference between "King" and "Man" represents the concept of "royalty" or "high status." Adding this "royalty" vector to "Woman" results in a vector very close to "Queen." This shows the space is structured and captures semantic relationships mathematically.

## Sources
- [GloVe: Global Vectors for Word Representation](https://nlp.stanford.edu/projects/glove/)
- [Gensim Documentation: Word2Vec](https://radimrehurek.com/gensim/models/word2vec.html)
- [Towards Data Science: Word Embeddings for NLP](https://towardsdatascience.com/word-embeddings-for-nlp-5b7fb1810500)
- [Jay Alammar: The Illustrated Word2Vec](https://jalammar.github.io/illustrated-word2vec/)
