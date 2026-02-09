# Named Entity Recognition (NER)

## Description
Named Entity Recognition (NER) is a subtask of information extraction that seeks to locate and classify named entities mentioned in unstructured text into predefined categories such as person names, organizations, locations, medical codes, time expressions, quantities, monetary values, percentages, etc.

## Definition
NER is typically modeled as a sequence labeling problem. Given a sequence of tokens $S = (t_1, t_2, \dots, t_n)$, the goal is to assign a tag $y_i$ to each token $t_i$:
$$f(t_i) = y_i, \quad y_i \in \{B-PER, I-PER, B-ORG, O, \dots\}$$
where **BIO** tagging is common:
- **B-** (Beginning)
- **I-** (Inside)
- **O** (Outside)

## Exercises

### Exercise 1: Theory (Easy)
**Question:** Identify the named entities and their types in the sentence: "Apple is looking at buying a U.K. startup for $1 billion."
**Answer:**
- "Apple": ORGANIZATION
- "U.K.": GPE (Geopolitical Entity / Location)
- "$1 billion": MONEY / QUANTITY

### Exercise 2: Coding (Medium)
**Task:** Use `spaCy` to extract and print the entities and their labels from a custom paragraph.

```python
import spacy

nlp = spacy.load("en_core_web_sm")
text = "Elon Musk founded SpaceX in 2002. The company is headquartered in Hawthorne, California."

doc = nlp(text)

for ent in doc.ents:
    print(f"Entity: {ent.text:15} | Label: {ent.label_}")
```

### Exercise 3: Theory (Hard)
**Question:** Why is NER more than just a dictionary lookup of names?
**Answer:** Many entities are ambiguous and depend on context (e.g., "Jordan" can be a name, a country, or even a brand). Furthermore, new companies, products, and people emerge every day, making it impossible to maintain a complete dictionary. Modern NER models use contextual clues (surrounding words) and character-level features to identify entities they have never seen before.

## Sources
- [Wikipedia: Named-entity recognition](https://en.wikipedia.org/wiki/Named-entity_recognition)
- [spaCy: Linguistic Features - Named Entity Recognition](https://spacy.io/usage/linguistic-features#named-entities)
- [NLTK: Extracting Information from Text](https://www.nltk.org/book/ch07.html)
- [Towards Data Science: Named Entity Recognition with Python](https://towardsdatascience.com/named-entity-recognition-with-nltk-and-spacy-8c4a7d881774)
