# Lemmatization

## Description
Lemmatization is a text normalization technique that reduces words to their meaningful base or dictionary form, known as a "lemma." Unlike stemming, lemmatization considers the word's context and its Part-of-Speech (POS) to ensure that the output is a valid word.

## Definition
Lemmatization is a mapping $L$ that takes a word $w$ and its Part-of-Speech tag $p$ to its lemma $m$:
$$L(w, p) = m$$

Example:
- `L("better", Adjective) = "good"`
- `L("rocks", Noun) = "rock"`
- `L("saw", Verb) = "see"` (requires context to distinguish from the tool "saw")

## Exercises

### Exercise 1: Theory (Easy)
**Question:** What is the lemma of "running" in the sentence "He is running fast"?
**Answer:** `run`.

### Exercise 2: Coding (Medium)
**Task:** Use `spaCy` to lemmatize a sentence. Observe how spaCy uses context to distinguish the lemma of "reading" as a noun vs. a verb.

```python
import spacy

nlp = spacy.load("en_core_web_sm")
text = "The reading of the book was fun. He is reading a book."
doc = nlp(text)

for token in doc:
    print(f"Word: {token.text:10} | Lemma: {token.lemma_:10} | POS: {token.pos_}")
```

### Exercise 3: Theory (Hard)
**Question:** Why is lemmatization generally computationally more expensive than stemming?
**Answer:** Lemmatization requires a lookup of the word in a dictionary/lexicon and, crucially, requires Part-of-Speech (POS) tagging to resolve ambiguities. Stemming simply follows a set of heuristic rules to chop off prefixes/suffixes, which is much faster but less accurate.

## Sources

