---
title: Reza Shamji
layout: default
permalink: /
---

**Biomedical Informatics Research Associate** at the [Zitnik Lab, Harvard Medical School](https://dbmi.hms.harvard.edu/people/reza-shamji).

I study how language models can use external evidence to reason reliably. In medicine, getting the right answer isn’t enough: we also need to be able to check how the model got there.

[Download my CV (PDF)](/Reza_Shamji_CV.pdf) · [GitHub](https://github.com/rezashamji) · [LinkedIn](https://www.linkedin.com/in/rezashamji/)

## Research Direction

The question I want to spend my life on is whether **free will and consciousness can be modeled mathematically**. AI gives me a concrete place to start: we can specify how a model learns, what evidence it can use, and which parts of its reasoning we can check.

I’m curious about what attention, training dynamics, and implicit bias can tell us about why current models work. I also want to understand what changes when we replace backpropagation’s global error signal with local learning rules or other ways of updating a model. These are concrete questions about learning, not a claim that a different update rule would explain consciousness.

I’d like to hear from people working on the mathematics of learning, alternatives to backpropagation, or formal accounts of agency, free will, and consciousness, especially across AI, mathematics, physics, and neuroscience.

## Research & Engineering

### [Zitnik Lab](https://zitniklab.hms.harvard.edu/) — Biomedical Informatics Research Associate _(2025 – Present)_

- Study when external evidence from relational databases and knowledge graphs helps language models reason reliably, and how to make the evidence behind clinical answers easier to check.
- Built a hybrid search datastore (SQLite FTS5 + FAISS) that lets researchers make their own collections searchable via a CLI or agent tools. Built a weekly refresh pipeline for European public-health dataset metadata.
- Co-led an October 2026 [ToolUniverse workshop at Harvard Medical School](https://www.linkedin.com/posts/rezashamji_aiforscience-aiagents-activity-7515142537779802112-BtGc), helping 55 clinicians, faculty, and researchers set up the platform and use it on their own research questions.
- Contributed a [GPT-OSS-20B integration](https://github.com/mims-harvard/CUREBench/pull/16) to the CURE-Bench starter kit.

### Kempner Institute — ML Research Engineer Intern, Multimodal AI _(Jun – Sept 2025)_

Advised by [Yilun Du](https://yilundu.github.io/) and [Sham Kakade](https://shamulent.github.io/).

- Built end-to-end visual question answering benchmarks for ChartQA, RealWorldQA, MMT-Bench, MathVista, DocVQA, and TextVQA.
- Integrated Qwen3-8B into cross-attention experiments and ran distributed training and evaluation on H100s with FSDP, DDP, Slurm, and Weights & Biases.

## Preprints & Manuscripts

- **[ToolUniverse: An open platform for democratizing AI scientists](https://arxiv.org/abs/2509.23426)** · *arXiv preprint, 2025; revised 2026*. Co-author. The [open-source platform](https://aiscientist.tools/) gives language models a standard way to use more than 2,700 scientific tools and had 1.1M+ downloads across 131 countries as of Oct 2026.
- **[Understanding the Design Space and Cross-Modality Transfer for Vision-Language Models](https://openreview.net/forum?id=xbc2l4NCzE)** · *Manuscript*. Co-author. Compared image tokenizers, fusion architectures, and layer-freezing strategies across 50+ vision-language model configurations. The study found that text-aware image tokenizers helped across tasks and that cross-modality transfer depended on how closely image and text representations were aligned.

## Selected Projects

### [Find Pics](https://github.com/rezashamji/find_pics) _(in development)_

An iPhone prototype for searching a photo library in plain language and saving the results as albums, without uploading photos. It checks highly ranked items and samples the rest of the library to estimate how many matches it found, relative to the model doing the checking.

### [ChainEnv RL Benchmarks](https://github.com/rezashamji/jax-chainenv-benchmarks)

A laptop-friendly JAX benchmark for sparse-reward exploration. It compares PPO, PQN, DDPG, and SAC in a tunable one-dimensional environment to separate the difficulty of discovering a reward from the difficulty of learning from it.

## Writing

- **[How AI Actually Works](https://rezashamji.substack.com/p/how-ai-actually-works)** · *May 2026*. A walk through the math of vision transformers, from pixels and patch embeddings to attention and vision-language models.
- **[An AI Researcher’s plane thoughts](https://rezashamji.substack.com/p/an-ai-researchers-plane-thoughts)** · *March 2026*. Asks whether the math behind today’s language models is the best path toward intelligence.
- **[Are Graph Neural Networks Our Path to Artificial General Intelligence?](https://rezashamji.substack.com/p/are-graph-neural-networks-our-path)** · *December 2025*. An introduction to how graph neural networks work.

## Education

**Harvard University** — A.B. in Computer Science (Secondary in Economics), May 2025.

## Technical Skills

- **Languages:** Python, C++, Java, OCaml, SQL
- **Machine learning:** PyTorch, JAX, Hugging Face Transformers and Tokenizers, TorchVision, WebDataset
- **Systems and data:** DDP, FSDP, DTensor, Slurm, NCCL, Docker, Conda, pandas, NumPy, SQLite FTS5, FAISS, Weights & Biases

English (native) · Mandarin (fluent)

## Contact

[reza_shamji@hms.harvard.edu](mailto:reza_shamji@hms.harvard.edu) · [LinkedIn](https://www.linkedin.com/in/rezashamji/) · [GitHub](https://github.com/rezashamji) · [Substack](https://rezashamji.substack.com/)
