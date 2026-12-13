---
layout: post
project: villager
title: 'VillagerAgent: A Graph-Based Multi-Agent Framework for Coordinating Complex Task Dependencies in Minecraft'
author: Yubo Dong, Xukun Zhu, Zhengzhe Pan, Linchao Zhu, Yi Yang
permalink: /2024/04/01/VillagerAgent.html
thumbnail: /assets/img/VillagerAgent/framework.png
description: Coordinate a team of agents in Minecraft. A task graph tells each agent what it can start and which steps must wait.
tags:
- VillagerAgent
- Multi-Agent
---

## When should an agent wait?

One agent can gather materials while a teammate prepares a building site. Some actions must happen in order, while others need to happen together. VillagerBench tests these dependencies in construction, farm-to-table cooking and escape-room challenges.

<figure class="clip"><video controls loop muted playsinline preload="none" aria-label="VillagerBench in Minecraft" poster="{{ '/assets/research/01.webp' | relative_url }}" src="{{ '/assets/research/01.mp4' | relative_url }}"></video><figcaption>VillagerBench in Minecraft · <a href="{{ '/assets/img/VillagerAgent/01.gif' | relative_url }}">Original GIF ↗</a></figcaption></figure>

## Coordinating the team

A task decomposer turns the goal into a directed acyclic graph. A controller assigns ready tasks to agents, while a state manager tracks what the team has done and how the environment has changed.

<figure class="plate"><a href="{{ '/assets/img/VillagerAgent/framework.png' | relative_url }}"><img loading="lazy" src="{{ '/assets/img/VillagerAgent/framework.png' | relative_url }}" alt="The task decomposer, agent controller and state manager."></a><figcaption>The task decomposer, agent controller and state manager.</figcaption></figure>

## VillagerBench

The benchmark provides more than 40 actions for agents to interact with the world. It tests how they distribute work, adapt to changing conditions and synchronize their actions.

<figure class="plate"><a href="{{ '/assets/img/VillagerAgent/benchmark.png' | relative_url }}"><img loading="lazy" src="{{ '/assets/img/VillagerAgent/benchmark.png' | relative_url }}" alt="Scenarios and task dependencies in VillagerBench."></a><figcaption>Scenarios and task dependencies in VillagerBench.</figcaption></figure>

<figure class="plate"><a href="{{ '/assets/img/VillagerAgent/radar.png' | relative_url }}"><img loading="lazy" src="{{ '/assets/img/VillagerAgent/radar.png' | relative_url }}" alt="Comparison across benchmark dimensions."></a><figcaption>Comparison across benchmark dimensions.</figcaption></figure>

## Demonstrations

<details class="demos"><summary>Minecraft · 9 recordings</summary><div class="clips"><figure class="clip"><video controls loop muted playsinline preload="none" aria-label="Run 1" poster="{{ '/assets/research/villagerbench-2.webp' | relative_url }}" src="{{ '/assets/research/villagerbench-2.mp4' | relative_url }}"></video><figcaption>Run 1 · <a href="{{ '/assets/img/VillagerAgent/villagerbench-2.gif' | relative_url }}">Original GIF ↗</a></figcaption></figure><figure class="clip"><video controls loop muted playsinline preload="none" aria-label="Run 2" poster="{{ '/assets/research/villagerbench-3.webp' | relative_url }}" src="{{ '/assets/research/villagerbench-3.mp4' | relative_url }}"></video><figcaption>Run 2 · <a href="{{ '/assets/img/VillagerAgent/villagerbench-3.gif' | relative_url }}">Original GIF ↗</a></figcaption></figure><figure class="clip"><video controls loop muted playsinline preload="none" aria-label="Run 3" poster="{{ '/assets/research/villagerbench-4.webp' | relative_url }}" src="{{ '/assets/research/villagerbench-4.mp4' | relative_url }}"></video><figcaption>Run 3 · <a href="{{ '/assets/img/VillagerAgent/villagerbench-4.gif' | relative_url }}">Original GIF ↗</a></figcaption></figure><figure class="clip"><video controls loop muted playsinline preload="none" aria-label="Run 4" poster="{{ '/assets/research/villagerbench-5.webp' | relative_url }}" src="{{ '/assets/research/villagerbench-5.mp4' | relative_url }}"></video><figcaption>Run 4 · <a href="{{ '/assets/img/VillagerAgent/villagerbench-5.gif' | relative_url }}">Original GIF ↗</a></figcaption></figure><figure class="clip"><video controls loop muted playsinline preload="none" aria-label="Run 5" poster="{{ '/assets/research/villagerbench-6.webp' | relative_url }}" src="{{ '/assets/research/villagerbench-6.mp4' | relative_url }}"></video><figcaption>Run 5 · <a href="{{ '/assets/img/VillagerAgent/villagerbench-6.gif' | relative_url }}">Original GIF ↗</a></figcaption></figure><figure class="clip"><video controls loop muted playsinline preload="none" aria-label="Run 6" poster="{{ '/assets/research/villagerbench-7.webp' | relative_url }}" src="{{ '/assets/research/villagerbench-7.mp4' | relative_url }}"></video><figcaption>Run 6 · <a href="{{ '/assets/img/VillagerAgent/villagerbench-7.gif' | relative_url }}">Original GIF ↗</a></figcaption></figure><figure class="clip"><video controls loop muted playsinline preload="none" aria-label="Run 7" poster="{{ '/assets/research/villagerbench-8.webp' | relative_url }}" src="{{ '/assets/research/villagerbench-8.mp4' | relative_url }}"></video><figcaption>Run 7 · <a href="{{ '/assets/img/VillagerAgent/villagerbench-8.gif' | relative_url }}">Original GIF ↗</a></figcaption></figure><figure class="clip"><video controls loop muted playsinline preload="none" aria-label="Run 8" poster="{{ '/assets/research/villagerbench-9.webp' | relative_url }}" src="{{ '/assets/research/villagerbench-9.mp4' | relative_url }}"></video><figcaption>Run 8 · <a href="{{ '/assets/img/VillagerAgent/villagerbench-9.gif' | relative_url }}">Original GIF ↗</a></figcaption></figure><figure class="clip"><video controls loop muted playsinline preload="none" aria-label="Run 9" poster="{{ '/assets/research/villagerbench-10.webp' | relative_url }}" src="{{ '/assets/research/villagerbench-10.mp4' | relative_url }}"></video><figcaption>Run 9 · <a href="{{ '/assets/img/VillagerAgent/villagerbench-10.gif' | relative_url }}">Original GIF ↗</a></figcaption></figure></div></details>

<details class="demos"><summary>Overcooked · 3 layouts</summary><figure class="clip"><video controls loop muted playsinline preload="none" aria-label="Kitchen layouts" poster="{{ '/assets/research/layouts.webp' | relative_url }}" src="{{ '/assets/research/layouts.mp4' | relative_url }}"></video><figcaption>Kitchen layouts · <a href="{{ '/assets/img/VillagerAgent/layouts.gif' | relative_url }}">Original GIF ↗</a></figcaption></figure><div class="clips"><figure class="clip"><video controls loop muted playsinline preload="none" aria-label="Cramped Room" poster="{{ '/assets/research/o0.webp' | relative_url }}" src="{{ '/assets/research/o0.mp4' | relative_url }}"></video><figcaption>Cramped Room · <a href="{{ '/assets/img/VillagerAgent/o0.gif' | relative_url }}">Original GIF ↗</a></figcaption></figure><figure class="clip"><video controls loop muted playsinline preload="none" aria-label="Asymmetric Advantages" poster="{{ '/assets/research/o1.webp' | relative_url }}" src="{{ '/assets/research/o1.mp4' | relative_url }}"></video><figcaption>Asymmetric Advantages · <a href="{{ '/assets/img/VillagerAgent/o1.gif' | relative_url }}">Original GIF ↗</a></figcaption></figure><figure class="clip"><video controls loop muted playsinline preload="none" aria-label="Coordination Ring" poster="{{ '/assets/research/o2.webp' | relative_url }}" src="{{ '/assets/research/o2.mp4' | relative_url }}"></video><figcaption>Coordination Ring · <a href="{{ '/assets/img/VillagerAgent/o2.gif' | relative_url }}">Original GIF ↗</a></figcaption></figure></div></details>

## Abstract

In this paper, we aim to evaluate multi-agent systems against complex dependencies, including spatial, causal, and temporal constraints. First, we construct a new benchmark, named **VillagerBench**, within the Minecraft environment. VillagerBench comprises diverse tasks crafted to test various aspects of multi-agent collaboration, from workload distribution to dynamic adaptation and synchronized task execution. Second, we introduce a Directed Acyclic Graph Multi-Agent Framework (**VillagerAgent**) to resolve complex inter-agent dependencies and enhance collaborative efficiency. This solution incorporates a task decomposer that creates a directed acyclic graph (DAG) for structured task management, an agent controller for task distribution, and a state manager for tracking environmental and agent data.

Our empirical evaluation on VillagerBench demonstrates that VillagerAgent outperforms the existing AgentVerse model, reducing hallucinations and improving task decomposition efficacy. The results underscore VillagerAgent's potential in advancing multi-agent collaboration, offering a scalable and generalizable solution in dynamic environments.
