# Stemming

## Description
Stemming is a rule-based process of stripping suffixes and prefixes from words to reduce them to their "root" or "stem" form. It is a crude heuristic that often results in non-dictionary terms, but it is extremely fast and effective for tasks like search indexing where keyword matching is prioritized over linguistic accuracy.

## Definition
Stemming is a transformation $S$ that maps a word string to a stem string based on linguistic rules:
$$S(w) = s$$

Example (using Porter Stemmer):
- `S("connection") = "connect"`
- `S("connected") = "connect"`
- `S("connecting") = "connect"`
- `S("university") = "univers"` (Over-stemming example)

## Exercises

### Exercise 1: Theory (Easy)
**Question:** What is the most famous stemming algorithm for English?
**Answer:** The Porter Stemming algorithm.

### Exercise 2: Coding (Medium)
**Task:** Use NLTK's `PorterStemmer` and `SnowballStemmer` to stem the words: "trouble", "troubling", "troubled". Compare the results.

```python
from nltk.stem import PorterStemmer, SnowballStemmer

words = ["trouble", "troubling", "troubled"]

ps = PorterStemmer()
ss = SnowballStemmer("english")

print("Porter Stemmer:", [ps.stem(w) for w in words])
print("Snowball Stemmer:", [ss.stem(w) for w in words])
```

### Exercise 3: Theory (Hard)
**Question:** Define "Over-stemming" and "Under-stemming" and provide an example of each.
**Answer:**
- **Over-stemming:** When two different words are reduced to the same stem even though they have different meanings (e.g., "university" and "universe" both stemmed to "univers").
- **Under-stemming:** When two words that are related are not reduced to the same stem (e.g., "data" and "datum" might remain different).

## Sources

