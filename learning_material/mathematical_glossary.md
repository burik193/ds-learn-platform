# Mathematical Glossary

This glossary contains formal mathematical definitions referenced throughout the learning materials.

---

## Probability Theory Foundations

### Probability Space {#probability-space}

**Definition:** A probability space is a triple $(\Omega, \mathcal{F}, P)$ where:
- $\Omega$ is a non-empty set called the **sample space**
- $\mathcal{F}$ is a **σ-algebra** over $\Omega$ (a collection of subsets of $\Omega$)
- $P: \mathcal{F} \to [0,1]$ is a **probability measure**

### σ-Algebra (σ-Field) {#sigma-algebra}

**Definition:** Let $\Omega$ be a non-empty set. A collection of subsets $\mathcal{F} \subseteq \mathcal{P}(\Omega)$ is a σ-algebra (σ-field) over $\Omega$ if:

a) $\emptyset \in \mathcal{F}$

b) $A \in \mathcal{F} \implies A^c := \Omega \setminus A \in \mathcal{F}$ (closed under complementation)

c) $A_i \in \mathcal{F}$ for all $i \in \mathbb{N} \implies \bigcup_{i \in \mathbb{N}} A_i \in \mathcal{F}$ (closed under countable unions)

**Remark:** These conditions imply that $\bigcap_{i \in \mathbb{N}} A_i \in \mathcal{F}$ (closed under countable intersections).

The pair $(\Omega, \mathcal{F})$ is called a **measurable space**.

### Measurable Space {#measurable-space}

**Definition:** A measurable space is a pair $(\Omega, \mathcal{F})$ where $\Omega$ is a non-empty set and $\mathcal{F}$ is a σ-algebra over $\Omega$.

### Random Variable {#random-variable}

**Definition:** Let $(\Omega, \mathcal{F}, P)$ be a probability space. A function $X: \Omega \to \mathbb{R}$ is called a **random variable** if it is $(\mathcal{F}, \mathcal{B}(\mathbb{R}))$-measurable, i.e., for all $B \in \mathcal{B}(\mathbb{R})$:

$$X^{-1}(B) := \{\omega \in \Omega : X(\omega) \in B\} \in \mathcal{F}$$

where $\mathcal{B}(\mathbb{R})$ denotes the Borel σ-algebra on $\mathbb{R}$.

---

## Distribution Functions

### Cumulative Distribution Function (CDF) {#cdf}

**Definition:** Let $X: \Omega \to \mathbb{R}$ be a random variable on a probability space $(\Omega, \mathcal{F}, P)$. The cumulative distribution function (CDF) of $X$ is the function $F_X: \mathbb{R} \to [0,1]$ defined by:

$$F_X(x) := P(X \leq x) = P(\{\omega \in \Omega : X(\omega) \leq x\})$$

for all $x \in \mathbb{R}$.

**Properties:**
- $F_X$ is non-decreasing
- $F_X$ is right-continuous
- $\lim_{x \to -\infty} F_X(x) = 0$ and $\lim_{x \to \infty} F_X(x) = 1$

### Probability Density Function (PDF) {#pdf}

**Definition:** Let $X: \Omega \to \mathbb{R}$ be a continuous random variable with CDF $F_X$. If there exists a non-negative function $f_X: \mathbb{R} \to \mathbb{R}_{\geq 0}$ such that:

$$F_X(x) = \int_{-\infty}^{x} f_X(t) \, dt$$

for all $x \in \mathbb{R}$, then $f_X$ is called the **probability density function** (PDF) of $X$.

**Properties:**
- $f_X(x) \geq 0$ for all $x \in \mathbb{R}$
- $\int_{-\infty}^{\infty} f_X(x) \, dx = 1$
- If $F_X$ is differentiable at $x$, then $f_X(x) = F_X'(x)$

### Probability Mass Function (PMF) {#pmf}

**Definition:** Let $X$ be a discrete random variable taking values in a countable set $S \subseteq \mathbb{R}$. The probability mass function (PMF) of $X$ is the function $p_X: \mathbb{R} \to [0,1]$ defined by:

$$p_X(x) := P(X = x)$$

**Properties:**
- $p_X(x) \geq 0$ for all $x \in \mathbb{R}$
- $\sum_{x \in S} p_X(x) = 1$
- $p_X(x) = 0$ for $x \notin S$

---

## Types of Random Variables

### Discrete Random Variable {#discrete-rv}

**Definition:** A random variable $X$ is called **discrete** if it takes values in a countable set $S \subseteq \mathbb{R}$.

### Continuous Random Variable {#continuous-rv}

**Definition:** A random variable $X$ is called **continuous** if its CDF $F_X$ is continuous and there exists a PDF $f_X$ such that:

$$F_X(x) = \int_{-\infty}^{x} f_X(t) \, dt$$

### Categorical Variable {#categorical-variable}

**Definition:** A categorical variable is a discrete random variable that takes values from a finite set of categories or labels without any inherent ordering. Examples: {red, blue, green}, {male, female}, {yes, no}.

### Ordinal Variable {#ordinal-variable}

**Definition:** An ordinal variable is a discrete random variable that takes values from a finite set of ordered categories. The categories have a meaningful order, but the distances between categories are not necessarily equal. Examples: {low, medium, high}, {strongly disagree, disagree, neutral, agree, strongly agree}.

---

## Expectation and Moments

### Expected Value (Mean) {#expected-value}

**Definition:** Let $X$ be a random variable.

**For discrete $X$:** If $X$ takes values $x_1, x_2, \ldots$ with PMF $p_X$, then:

$$E[X] := \sum_{i} x_i \cdot p_X(x_i)$$

provided the sum converges absolutely.

**For continuous $X$:** If $X$ has PDF $f_X$, then:

$$E[X] := \int_{-\infty}^{\infty} x \cdot f_X(x) \, dx$$

provided the integral converges absolutely.

### Variance {#variance}

**Definition:** Let $X$ be a random variable with $E[X] = \mu$. The variance of $X$ is:

$$\text{Var}(X) := E[(X - \mu)^2] = E[X^2] - (E[X])^2$$

### Standard Deviation {#standard-deviation}

**Definition:** The standard deviation of a random variable $X$ is:

$$\sigma_X := \sqrt{\text{Var}(X)}$$

---

## Common Distributions

### Normal Distribution {#normal-distribution}

**Definition:** A continuous random variable $X$ follows a normal distribution with parameters $\mu \in \mathbb{R}$ and $\sigma^2 > 0$, denoted $X \sim \mathcal{N}(\mu, \sigma^2)$, if its PDF is:

$$f_X(x) = \frac{1}{\sigma\sqrt{2\pi}} \exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right)$$

for all $x \in \mathbb{R}$.

**Standard Normal:** $\mathcal{N}(0, 1)$ with $\mu = 0$ and $\sigma^2 = 1$.

### Uniform Distribution {#uniform-distribution}

**Definition:** A continuous random variable $X$ follows a uniform distribution on $[a, b]$, denoted $X \sim \text{Uniform}(a, b)$, if its PDF is:

$$f_X(x) = \begin{cases} \frac{1}{b-a} & \text{if } x \in [a, b] \\ 0 & \text{otherwise} \end{cases}$$

---

## Set Theory and Functions

### Preimage (Inverse Image) {#preimage}

**Definition:** Let $f: X \to Y$ be a function and $A \subseteq Y$. The preimage (or inverse image) of $A$ under $f$ is:

$$f^{-1}(A) := \{x \in X : f(x) \in A\}$$

### Borel σ-Algebra {#borel-sigma-algebra}

**Definition:** The Borel σ-algebra on $\mathbb{R}$, denoted $\mathcal{B}(\mathbb{R})$, is the smallest σ-algebra containing all open intervals $(a, b)$ where $a, b \in \mathbb{R}$.

---

## Descriptive Statistics

### Median {#median}

**Definition:** The median of a random variable $X$ with CDF $F_X$ is any value $m$ such that:

$$F_X(m) \geq \frac{1}{2} \quad \text{and} \quad P(X \geq m) \geq \frac{1}{2}$$

For continuous distributions, the median is the value $m$ satisfying $F_X(m) = \frac{1}{2}$.

### Mode {#mode}

**Definition:** 
- **For discrete variables:** The mode is the value $x$ that maximizes the PMF: $\arg\max_x p_X(x)$
- **For continuous variables:** The mode is the value $x$ that maximizes the PDF: $\arg\max_x f_X(x)$

### Quantile {#quantile}

**Definition:** Let $X$ be a random variable with CDF $F_X$ and $p \in (0, 1)$. The $p$-quantile (or $p$th quantile) of $X$ is:

$$q_p := \inf\{x \in \mathbb{R} : F_X(x) \geq p\}$$

**Special cases:**
- $q_{0.25}$ = first quartile (Q1)
- $q_{0.50}$ = median (Q2)
- $q_{0.75}$ = third quartile (Q3)

### Interquartile Range (IQR) {#iqr}

**Definition:** The interquartile range is:

$$\text{IQR} := Q_3 - Q_1 = q_{0.75} - q_{0.25}$$

It measures the spread of the middle 50% of the data.

---

## Related Concepts

### Measurability {#measurability}

**Definition:** Let $(X, \mathcal{A})$ and $(Y, \mathcal{B})$ be measurable spaces. A function $f: X \to Y$ is called $(\mathcal{A}, \mathcal{B})$-measurable if:

$$f^{-1}(B) \in \mathcal{A} \quad \text{for all } B \in \mathcal{B}$$

### Probability Measure {#probability-measure}

**Definition:** Let $(\Omega, \mathcal{F})$ be a measurable space. A function $P: \mathcal{F} \to [0,1]$ is a probability measure if:

a) $P(\Omega) = 1$ (normalization)

b) For any countable collection of pairwise disjoint sets $\{A_i\}_{i \in \mathbb{N}} \subseteq \mathcal{F}$:

$$P\left(\bigcup_{i \in \mathbb{N}} A_i\right) = \sum_{i \in \mathbb{N}} P(A_i)$$ 

(countable additivity or σ-additivity)
