# Part-of-Speech (POS) Tagging

## Description
Part-of-Speech (POS) tagging is the process of marking up a word in a text (corpus) as corresponding to a particular part of speech, based on both its definition and its context—i.e., its relationship with adjacent and related words in a phrase, sentence, or paragraph.

## Definition
POS tagging is a sequence mapping $P$ that assigns a grammatical category $c$ to each token $t$ in a sequence:
$$P(t_1, t_2, \dots, t_n) = (c_1, c_2, \dots, c_n)$$
Common tagsets include the **Penn Treebank** (e.g., `NN` for noun, `VB` for verb, `JJ` for adjective).

## Exercises

### Exercise 1: Theory (Easy)
**Question:** Label the parts of speech for the words in: "The quick brown fox".
**Answer:** The (Determiner), quick (Adjective), brown (Adjective), fox (Noun).

### Exercise 2: Coding (Medium)
**Task:** Use `nltk` to perform POS tagging on a sentence and print the tags using the Penn Treebank format.

```python
import nltk
from nltk.tokenize import word_tokenize
from nltk.tag import pos_tag

# nltk.download('averaged_perceptron_tagger')
# nltk.download('punkt')

text = "In NLP, computers understand human language."
tokens = word_tokenize(text)
tags = pos_tag(tokens)

print(tags)
```

### Exercise 3: Theory (Hard)
**Question:** Explain how Hidden Markov Models (HMMs) were traditionally used for POS tagging.
**Answer:** HMMs treat POS tagging as a decoding problem. The Part-of-Speech tags are "hidden states," and the words are "observations." The model learns two sets of probabilities: **Transition probabilities** (likelihood of one tag following another, e.g., Adjective followed by Noun) and **Emission probabilities** (likelihood of a word being produced by a specific tag). The Viterbi algorithm is then used to find the most probable sequence of tags for a given sequence of words.

## Sources

