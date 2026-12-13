---
layout: post
project: messagesieve
title: 'MessageSieve: Runtime Message Pruning for Accurate and Efficient LLM-Based Multi-Agent Communication'
author: Nianhao You, Yubo Dong, Jun Wang, Hehe Fan, Yi Yang
permalink: /messagesieve/
thumbnail: /assets/figures/messagesieve.webp
description: Decide what each agent needs to read before its next turn. Forward the full message, extract the useful evidence, or skip it.
---

## What should reach the next agent?

Two agents may receive the same draft but need different things from it. A reviewer might need the entire argument. A fact checker might only need one quotation. MessageSieve makes that choice at runtime for each receiver, while the underlying communication graph stays fixed.

<figure class="plate"><a href='https://github.com/NianhaoYou/MessageSieve/blob/main/assets/intro.png'><img loading="lazy" src='{{ "/assets/research/ms-intro.webp" | relative_url }}' alt="The same agent graph can deliver different messages for different queries."></a><figcaption>The same agent graph can deliver different messages for different queries.</figcaption></figure>

## Three ways to deliver a message

<div class="modes"><div><strong>Full</strong>Pass the original message to the receiver.</div><div><strong>Lite</strong>Keep only extracted evidence from the message.</div><div><strong>Mute</strong>Skip this message for this call.</div></div>

The system builds a compact card for each message, maps relationships between cards and decides which messages to admit. It then assembles the receiving agent’s view. These steps require no additional model calls or training.

<figure class="plate"><a href='https://github.com/NianhaoYou/MessageSieve/blob/main/assets/method.png'><img loading="lazy" src='{{ "/assets/research/ms-method.webp" | relative_url }}' alt="Card Builder, Relation Mapper, Admission Gate and View Projector."></a><figcaption>Card Builder, Relation Mapper, Admission Gate and View Projector.</figcaption></figure>

Both diagrams come from the [MessageSieve repository](https://github.com/NianhaoYou/MessageSieve), which also includes the task prompts and evaluation scripts.
