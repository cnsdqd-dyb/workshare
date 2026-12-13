---
layout: post
project: superresearch
title: 'Super Research: Answering Highly Complex Questions with Large Language Models through Super Deep and Super Wide Research'
author: Yubo Dong, Nianhao You, Yuxuan Hou, Zixun Sun, Yue Zhang, Liang Zhang, Siyuan Zhao, Hehe Fan
permalink: /2026/02/24/SuperResearch.html
thumbnail: /assets/figures/superresearch.webp
description: Follow a research agent from its first query to a fully sourced report. A graph connects claims to their supporting evidence.
tags:
- SuperResearch
- LLM
- Agent
- Graph Reasoning
- Benchmark
---

## How far should a research agent search?

An agent may find dozens of sources that repeat one claim and only a single source that contradicts it. Super Research asks the agent to plan an investigation, search broadly for perspectives, then follow uncertain claims back to their evidence.

<div class="modes"><div><strong>300</strong>Expert-written questions</div><div><strong>12</strong>Research systems</div><div><strong>3,600</strong>Complete reports</div></div>

<figure class="plate"><a href='{{ "/assets/img/feature-img/data_dist_01.png" | relative_url }}'><img loading="lazy" src='{{ "/assets/research/data_dist_01.webp" | relative_url }}' alt="Domains, question structure and report statistics across the benchmark."></a><figcaption>Domains, question structure and report statistics across the benchmark.</figcaption></figure>

## Audit a report

A graph links each conclusion to the evidence behind it. The audit examines five dimensions, covering how much of the question the report answers, whether the argument holds together, how useful and objective it is, and how it distributes citations across sources.

<figure class="plate"><a href='{{ "/assets/img/feature-img/superresearch-pipeline.png" | relative_url }}'><img loading="lazy" src='{{ "/assets/research/superresearch-pipeline.webp" | relative_url }}' alt="The research and graph-based auditing pipeline."></a><figcaption>The research and graph-based auditing pipeline.</figcaption></figure>

Explore individual cases in the [benchmark interface](https://cnsdqd-dyb.github.io/Super-Research-Benchmark/) or [download the complete release](https://github.com/cnsdqd-dyb/Super-Research-Benchmark/releases/tag/v2026.10.13) to work offline.
