---
layout: post
project: structsvg
title: 'StructSVG: Tree-Graph Guided Multi-Agent Text-to-SVG Generation'
author: Zixun Sun, Yubo Dong, Hehe Fan
permalink: /structsvg/
thumbnail: /assets/figures/structsvg.webp
description: Plan an illustration as a tree of parts. Specialist agents draw, check and refine the parts while keeping the SVG editable.
---

## From a prompt to editable parts

A balloon has an envelope, ropes and a basket. In StructSVG, the hierarchy records which parts belong together. A graph adds spatial relationships, such as which parts touch and which sit in front of others.

<div class="gallery"><a href="{{ '/assets/research/fish.svg' | relative_url }}"><img src="{{ '/assets/research/fish.svg' | relative_url }}" alt="Fish"><span>Fish ↗</span></a><a href="{{ '/assets/research/balloon.svg' | relative_url }}"><img src="{{ '/assets/research/balloon.svg' | relative_url }}" alt="Balloon"><span>Balloon ↗</span></a><a href="{{ '/assets/research/bee.svg' | relative_url }}"><img src="{{ '/assets/research/bee.svg' | relative_url }}" alt="Bee"><span>Bee ↗</span></a></div>

Open an example to inspect the original vector artwork from the [StructSVG gallery](https://github.com/sealost/StructSVG/tree/main/assets/gallery).

## How the agents divide the work

<figure class="plate"><a href="{{ '/assets/figures/structsvg.webp' | relative_url }}" target="_blank" rel="noopener" title="Open full-size figure"><img loading="lazy" src="{{ '/assets/figures/structsvg.webp' | relative_url }}" alt="StructSVG method diagram from the authors’ presentation. Planning, drafting and refinement."></a><figcaption>StructSVG method diagram from the authors’ presentation. Planning, drafting and refinement.</figcaption></figure>

1. **Plan the illustration.** The coordinator and tree builder organize the prompt into parts and spatial constraints.
2. **Draft alternatives.** The SVG engineer creates candidates with stable element identifiers that match the plan.
3. **Review and refine.** A critic checks individual parts and the composition. The team can revise one component without redrawing the entire illustration.

The [editor demonstration](https://github.com/sealost/StructSVG/blob/main/assets/videos/structsvg-editor-demo.mp4) shows how stable identifiers support component-level edits.
