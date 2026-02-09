# Tokenization

## Description
Tokenization is the process of breaking down a continuous text into smaller units called "tokens." These tokens can be words, subwords, or characters. It is the first step in almost every NLP pipeline, converting unstructured text into a structured format that machines can process.

## Definition
Mathematically, tokenization is a function $T$ that takes a sequence of characters $S$ and maps it to a sequence of tokens $t_1, t_2, \dots, t_n$:
$$T(S) = (t_1, t_2, \dots, t_n)$$

### Types of Tokenization:
- **Word Tokenization:** Splitting text into individual words based on whitespace and punctuation.
- **Sentence Tokenization:** Splitting a paragraph/document into individual sentences.
- **Subword Tokenization (BPE, WordPiece):** Splitting rare words into common subword units (e.g., "smartest" $\to$ ["smart", "est"]). This is widely used in Transformer models to handle Out-of-Vocabulary (OOV) words.

## Exercises

### Exercise 1: Theory (Easy)
**Question:** Tokenize the following sentence into words: "NLP, which started in the 1950s, is amazing!"
**Answer:** `["NLP", ",", "which", "started", "in", "the", "1950s", ",", "is", "amazing", "!"]`

### Exercise 2: Coding (Medium)
**Task:** Use `nltk` to tokenize a sample text into both words and sentences. Perform the same using `spaCy` and compare the treatment of punctuation.

```python
import nltk
from nltk.tokenize import word_tokenize, sent_tokenize
import spacy

# Ensure nltk resources are downloaded
# nltk.download('punkt')

text = "Hello world! This is NLP. Mr. Smith isn't here."

# NLTK
print("NLTK Word Tokens:", word_tokenize(text))
print("NLTK Sent Tokens:", sent_tokenize(text))

# spaCy
nlp = spacy.load("en_core_web_sm")
doc = nlp(text)
print("spaCy Word Tokens:", [token.text for token in doc])
print("spaCy Sent Tokens:", [sent.text for sent in doc.sents])
```

### Exercise 3: Theory (Hard)
**Question:** Why is subword tokenization preferred over word tokenization in modern Large Language Models (LLMs)?
**Answer:** Subword tokenization (like BPE) solves the "OOV problem." It allows the model to represent any word by breaking it into smaller pieces present in the fixed-size vocabulary. It also captures morphological similarities (e.g., "predict", "predicting", "prediction" share the "predict" subword).

## Sources

