---
layout: post
project: hiloprune
title: 'Hi-Lo Prune: Look at What You''ll Lose before Pruning with Hierarchical Token Selection'
author: Zixun Sun, Yubo Dong, Hehe Fan, Yi Yang
permalink: /2026/06/01/HiLoPrune.html
thumbnail: /assets/research/hilo.webp
description: Select visual tokens at two scales and transfer useful information into the retained set before pruning the rest.
date: 2026-06-01
---

## What does a discarded token carry?

Long visual sequences make vision-language inference expensive. Even a patch that looks redundant can still carry evidence a later layer needs. Hi-Lo Prune uses attention to transfer that evidence before it removes tokens.

<figure class="plate"><a href='https://openaccess.thecvf.com/content/CVPR2026/html/Sun_Hi-Lo_Prune_Look_at_What_Youll_Lose_before_Pruning_with_CVPR_2026_paper.html'><img loading="lazy" src='{{ "/assets/research/hilo.webp" | relative_url }}' alt="Hierarchical selection and attention-guided merging before pruning. Figure 2 from the paper."></a><figcaption>Hierarchical selection and attention-guided merging before pruning. Figure 2 from the paper.</figcaption></figure>

## Three steps, no additional training

1. **Select.** Low-level features supply a diverse pool of patches. Higher-level features help choose which tokens to retain.
2. **Merge.** Attention moves useful information from pruning candidates into the retained set.
3. **Prune.** Removing the candidates at an early Transformer layer reduces the amount of work in subsequent layers.

The authors evaluate the method on Qwen2-VL, Qwen2.5-VL, Qwen3-VL and LLaVA. The [supplement](https://openaccess.thecvf.com/content/CVPR2026/supplemental/Sun_Hi-Lo_Prune_Look_CVPR_2026_supplemental.pdf) gives additional experimental details.
