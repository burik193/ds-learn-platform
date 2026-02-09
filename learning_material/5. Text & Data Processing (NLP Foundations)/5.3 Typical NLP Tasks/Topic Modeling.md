# Topic Modeling

## Description
Topic Modeling is a type of statistical model for discovering the abstract "topics" that occur in a collection of documents. It is an unsupervised machine learning technique that scans a set of documents, detects word and phrase patterns within them, and automatically clusters word groups and similar expressions that best characterize a set of documents.

## Definition
The most common algorithm is **Latent Dirichlet Allocation (LDA)**. It treats each document as a mixture of various topics and each topic as a mixture of various words.

### LDA Generative Process:
1. For each document, choose a distribution over topics.
2. For each word in the document:
   - Choose a topic from the distribution.
   - Choose a word from the corresponding topic's word distribution.

## Exercises

### Exercise 1: Theory (Easy)
**Question:** Is topic modeling a supervised or unsupervised learning task?
**Answer:** Unsupervised. It does not require labeled data; it finds patterns and clusters based on the word distributions in the text.

### Exercise 2: Coding (Medium)
**Task:** Use `gensim` to perform LDA on a small corpus and print the top words for each discovered topic.

```python
from gensim import corpora, models

# Sample data
documents = [
    "Machine learning is great",
    "NLP stands for Natural Language Processing",
    "I like to eat pizza and pasta",
    "Artificial intelligence and neural networks are cool",
    "The restaurant has Italian food"
]

# Simple tokenization
texts = [[word for word in doc.lower().split()] for doc in documents]
dictionary = corpora.Dictionary(texts)
corpus = [dictionary.doc2bow(text) for text in texts]

# Train LDA
lda_model = models.LdaModel(corpus, num_topics=2, id2word=dictionary, passes=10)

for idx, topic in lda_model.print_topics(-1):
    print(f"Topic: {idx} \nWords: {topic}")
```

### Exercise 3: Theory (Hard)
**Question:** How do you determine the "optimal" number of topics for an LDA model?
**Answer:** There is no single "correct" number. Common methods include:
1. **Coherence Score:** Measuring how semantically similar the high-scoring words in a topic are. Higher coherence generally means better topics.
2. **Perplexity:** A measure of how well the model predicts a held-out set of documents (lower is better, but it doesn't always correlate with human interpretability).
3. **Visualization:** Using tools like `pyLDAvis` to check for topic overlap and size.

## Sources

