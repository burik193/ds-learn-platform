# Sentiment Analysis

## Description
Sentiment Analysis (also known as opinion mining) is the use of natural language processing to systematically identify, extract, quantify, and study affective states and subjective information. It is widely used to determine whether a piece of writing is positive, negative, or neutral.

## Definition
Mathematically, sentiment analysis can be framed as a classification problem $C$ where a document $d$ is mapped to a label $y \in \{+1, 0, -1\}$ (representing Positive, Neutral, Negative):
$$C(d) = y$$

### Approaches:
1. **Lexicon-based:** Uses a dictionary of words with pre-assigned sentiment scores (e.g., VADER, TextBlob).
2. **Machine Learning-based:** Training a classifier (Naive Bayes, SVM) on a labeled dataset (e.g., IMDB reviews).
3. **Deep Learning-based:** Using RNNs, LSTMs, or Transformers (BERT) to capture long-range dependencies and context.

## Exercises

### Exercise 1: Theory (Easy)
**Question:** Which of the following sentences would likely be classified as "Negative" by a sentiment analysis model?
a) "The food was delicious and the service was fast."
b) "I had a neutral experience at the bank today."
c) "The movie was a complete waste of time and money."
**Answer:** c).

### Exercise 2: Coding (Medium)
**Task:** Use the `TextBlob` library to calculate the sentiment polarity of several sentences.

```python
from textblob import TextBlob

sentences = [
    "I love this new phone! It is amazing.",
    "The weather is absolute garbage today.",
    "I am going to the store to buy some bread."
]

for s in sentences:
    blob = TextBlob(s)
    print(f"Text: {s}")
    print(f"Polarity: {blob.sentiment.polarity:.2f} (1: Positive, -1: Negative)\n")
```

### Exercise 3: Theory (Hard)
**Question:** Why is sarcasm one of the biggest challenges for sentiment analysis models?
**Answer:** Sarcasm involves saying the opposite of what is meant, often using positive words to convey a negative sentiment (e.g., "Oh great, another flat tire!"). Models that rely on individual word meanings (BoW or lexicon-based) will fail. Even deep learning models require a high degree of contextual understanding and sometimes cultural knowledge to detect it correctly.

## Sources

