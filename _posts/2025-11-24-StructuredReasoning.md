---
layout: post
project: structured
title: 'Structured Reasoning for LLMs: A Unified Framework for Efficiency and Explainability'
author: Yubo Dong, Hehe Fan, Linchao Zhu, Yi Yang
permalink: /2025/11/24/StructuredReasoning.html
thumbnail: /assets/figures/structured.webp
description: Which reasoning steps actually support the answer? Step labels and dependency graphs make it possible to trace their contributions.
tags:
- Structured Reasoning
- LLMs
- Graph Reasoning
- Reinforcement Learning
- ICLR 2026
---

## Reasoning one step at a time

A model can arrive at the right answer after several false starts. To identify which steps mattered, the method labels cognitive operations and turns their dependencies into a directed acyclic graph.

<figure class="plate"><a href='{{ "/assets/img/feature-img/pipeline.png" | relative_url }}'><img loading="lazy" src='{{ "/assets/research/pipeline.webp" | relative_url }}' alt="From annotated reasoning steps to a dependency graph and structure-aware rewards."></a><figcaption>From annotated reasoning steps to a dependency graph and structure-aware rewards.</figcaption></figure>

## Two training signals

**MaxFlow** measures how the steps in a single graph contribute to the answer. **LCS** compares sequences from multiple answers to identify reasoning paths they share.

Explore the [interactive analyzer](https://cnsdqd-dyb.github.io/Enhancing-Large-Language-Models-through-Structured-Reasoning/) or inspect the [516 public examples](https://huggingface.co/datasets/FreeFrank/Structured-Reasoning) covering 23 cognitive step types. See the [release roadmap](https://github.com/cnsdqd-dyb/Enhancing-Large-Language-Models-through-Structured-Reasoning/blob/main/ROADMAP.md) for implementation details.

## Efficiency and stability

We evaluated 1.5B and 7B models across six mathematics benchmarks and three out-of-domain datasets. MaxFlow and LCS improved on GRPO across multiple context lengths. The temperature sweep tests how consistently the model performs as sampling becomes more diverse.

<figure class="plate"><a href='{{ "/assets/img/feature-img/teaser_a_1.png" | relative_url }}'><img loading="lazy" src='{{ "/assets/research/teaser_a_1.webp" | relative_url }}' alt="Efficiency comparison for the smaller model."></a><figcaption>Efficiency comparison for the smaller model.</figcaption></figure>

<figure class="plate"><a href='{{ "/assets/img/feature-img/teaser_a_2.png" | relative_url }}'><img loading="lazy" src='{{ "/assets/research/teaser_a_2.webp" | relative_url }}' alt="Comparison across training lengths for the larger model."></a><figcaption>Comparison across training lengths for the larger model.</figcaption></figure>

<figure class="plate"><a href='{{ "/assets/img/feature-img/teaser_b.png" | relative_url }}'><img loading="lazy" src='{{ "/assets/research/teaser_b.webp" | relative_url }}' alt="Performance over the sampling temperature sweep."></a><figcaption>Performance over the sampling temperature sweep.</figcaption></figure>

## Which steps can be removed?

The interference injection and selective removal experiment adds irrelevant steps to an existing trace. A perfect filtering score of 1 means the method identified all injected steps. The experiments compare graph-based selection against perplexity and random removal.

<figure class="plate"><a href='{{ "/assets/img/feature-img/teaser_c.png" | relative_url }}'><img loading="lazy" src='{{ "/assets/research/teaser_c.webp" | relative_url }}' alt="Step removal strategies and their effect on reasoning."></a><figcaption>Step removal strategies and their effect on reasoning.</figcaption></figure>

<figure class="plate"><a href='{{ "/assets/img/feature-img/flow_pruning.png" | relative_url }}'><img loading="lazy" src='{{ "/assets/research/flow_pruning.webp" | relative_url }}' alt="Interference injection and selective removal."></a><figcaption>Interference injection and selective removal.</figcaption></figure>

## Layer analysis

The early layers alternate between local refinement and broader attention. From around layer 14, both models show more sustained integration across steps at the 0.1 attention threshold.

<figure class="plate"><a href='{{ "/assets/img/feature-img/transformer_attention_smooth_gradient_15.png" | relative_url }}'><img loading="lazy" src='{{ "/assets/research/transformer_attention_smooth_gradient_15.webp" | relative_url }}' alt="Step attention across layers of the 1.5B model."></a><figcaption>Step attention across layers of the 1.5B model.</figcaption></figure>

<figure class="plate"><a href='{{ "/assets/img/feature-img/transformer_attention_smooth_gradient.png" | relative_url }}'><img loading="lazy" src='{{ "/assets/research/transformer_attention_smooth_gradient.webp" | relative_url }}' alt="Step attention across layers of the 7B model."></a><figcaption>Step attention across layers of the 7B model.</figcaption></figure>

## Abstract

Recent Large Language Models (LLMs) have made remarkable progress, but they still struggle with complex reasoning tasks such as logical deduction and planning. This is partly because they rely primarily on token-level probability relationships, which limits their ability to reason effectively. In this paper, inspired by cognitive science and neurosymbolic AI, we introduce **Structured Reasoning**, which aims at enhancing the reasoning capabilities of LLMs from the step level.

To this end, we first collect high‑frequency, domain‑agnostic reasoning step tags and construct a structured reasoning dataset with those tags. Then, we treat a reasoning process as a **directed acyclic graph**, where the vertices represent steps and the edges indicate the direction of reasoning. In this context, an efficient reasoning process corresponds to, or can be characterized by, a sparse reasoning graph.

To construct reasoning graphs, we introduce structured tags for reliable step extraction from LLM outputs.

* **Single-graph optimization:** We propose the **MaxFlow** reward, which rewards graphs with balanced node contributions and fewer redundant steps. The quality of a sparse reasoning graph can be reflected by the total flow from all steps to the final answer.
* **Multi-graph comparison:** We propose the **LCS** reward, which selects reliable reasoning paths by identifying optimal common subsequences (consecutive steps) shared across multiple generated responses (sequences).

Experiments with DeepSeek-R1-Distill-Qwen-1.5B and 7B models show that our method consistently outperforms GRPO and other carefully tuned baselines across various context lengths (0.5k–8k). Structured Reasoning shows particular strength in efficiency (better performance with fewer steps) and stability (consistently generating high-quality outputs across a temperature range of 0.1 to 1.0).
