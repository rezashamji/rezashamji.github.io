# Reza Shamji

**AI Researcher** @ [Zitnik Lab](https://zitniklab.hms.harvard.edu/), Harvard Medical School · Co-author, **ToolUniverse** (*Nature Methods* 2026)

*I train AI agents whose every claim can be checked against evidence — and I want to use them to study what makes a real decision.*

> **New → [ToolUniverse is out in *Nature Methods*](https://doi.org/10.1038/s41592-026-03412-3)** · **Essay → [How AI Actually Works](https://rezashamji.substack.com/p/how-ai-actually-works)**, AI from the ground up through the math, no buzzwords.

---

## What I work on

**Verifiable reasoning.** Language models answer fluently, but in medicine a fluent answer you can't check is worse than none. I train small, open models to search an evidence collection and cite the exact passage behind every claim, so a clinician can verify the answer instead of trusting it. My current focus is the reinforcement-learning reward itself: grounding rewards move accuracy unpredictably, so I'm designing **claim-level credit assignment** that rewards only the claims that are both verified against evidence *and* needed for the right answer.

**The question underneath.** What I ultimately want to understand is *agency*: what makes a decision a real choice — one that comes from you, rather than from fixed laws or pure chance. Physics says everything is determined or random, and neither sounds like choosing. AI agents are a new kind of lab for that question: unlike brains, we can build them, train them, and look inside. Making an agent's reasoning checkable, claim by claim, is the first step toward studying how it actually decides.

---

## Highlights

- **Best Poster Award (3rd place)**, HMS DBMI Science Day 2026, for *GuidelineLM*, my first-author clinical reasoning model
- **Lead the Zitnik Lab's Gates Foundation–funded grounded clinical reasoning project**; selected for the invite-only Gates Foundation Build-a-thon (Seattle, 2026)
- **Co-author, ToolUniverse** (*Nature Methods* 2026): 2,700+ scientific tools for AI agents, 1.3M+ downloads, Anthropic-verified Claude connector
- **Lead instructor**, HMS workshop *AI Scientists with ToolUniverse* for ~55 physicians, faculty, and PhD students (Oct 2026)

---

## Publications, manuscripts & posters

- **[ToolUniverse: an open platform for democratizing AI scientists](https://doi.org/10.1038/s41592-026-03412-3)** · *Nature Methods*, 2026
  S. Gao, R. Zhu, P. Sui, Z. Kong, S. Aldogom, Y. Huang, A. Noori, **R. Shamji**, K. Parvataneni, T. Tsiligkaridis, M. Zitnik · [arXiv](https://arxiv.org/abs/2509.23426) · [code](https://github.com/mims-harvard/ToolUniverse) · [aiscientist.tools](https://aiscientist.tools)
  An open ecosystem that lets AI agents call 2,700+ scientific tools through one standard interface. 1.3M+ PyPI downloads, ~1.9K GitHub stars, and an Anthropic-verified connector in Claude. Featured in [Nature](https://www.nature.com/articles/d41586-025-03246-7), [Science](https://www.science.org/content/article/can-ai-capture-mind-boggling-complexity-human-cell), and [Decoding Bio's BioByte](https://decodingbio.substack.com/p/biobyte-134-tooluniverse-democratizes).

- **Rewarding Evidence-Verified Reasoning That the Answer Needs: Claim-Level Credit Assignment for Search Agents** · *manuscript in preparation*
  An RL reward that credits a search agent's claims only when they are both verified against retrieved evidence and necessary for the correct answer, tested on multi-hop QA and WHO clinical guidelines.

- **GuidelineLM: Clinical Decision Support with Cited Evidence** · *Poster, HMS DBMI Science Day 2026* · **Best Poster Award (3rd place)**
  **R. Shamji**, M. Zitnik. An 8B open model, trained with supervised fine-tuning then reinforcement learning, that searches WHO guidelines and cites its evidence. It matches GPT-6 Astra's closed-book decision accuracy (71.7%), and RL raised the share of cited claims supported by their passage from 66.5% to 86.9%.

- **Understanding the Design Space and Cross-Modality Transfer for Vision-Language Models** · *manuscript, 2025*
  T. Ngotiaoco, Y. Mazloumi, L. Lam, R. Zhao, **R. Shamji**, S. Kakade, Y. Du. 50+ controlled VLM configurations across image tokenizers, fusion architectures, and freezing recipes on a Qwen3 backbone.

---

## Research & engineering

### [Zitnik Lab](https://zitniklab.hms.harvard.edu/), Harvard Medical School — Associate in Biomedical Informatics _(Sept 2025 – Present)_

**Grounded clinical reasoning (Gates Foundation)**
- Lead the lab's Gates Foundation–funded project: training open LLMs (Qwen3; SFT → GRPO) to search 6,000+ clinical guidelines and cite the passage behind every claim, aimed at clinicians in low-resource settings
- 8B model matches GPT-6 Astra's closed-book decision accuracy (71.7%); 86.9% of cited claims are supported by their passage; in clinician review, 87% of claims were judged correct and supported
- Present results to Gates Foundation program staff; one of two lab members selected for the invite-only Gates Build-a-thon (Seattle, Mar 2026), where I built and presented **ARK+**, a clinician-feedback memory layer for the lab's knowledge-graph agent, to 100+ attendees

**Claim-level credit assignment for search agents**
- Designing RL rewards that credit only evidence-verified reasoning the answer needs, in a matched Search-R1 setup with an LLM judge and held-out validation; multi-node RL on Harvard's Slurm cluster

**ToolUniverse** (*Nature Methods* 2026) — about 9K merged lines
- **Hybrid semantic-keyword datastore** (SQLite FTS5 + FAISS, CLI, Hugging Face sync) so any lab can make its documents searchable by agents
- **21 EU public-health tools** over ~300 datasets from FAIR DCAT-AP metadata, refreshed weekly
- **AlphaFold** (UniProt) and **HHS MyHealthFinder** tools to ground agents in structural biology and preventive-care guidance
- **ESM-C protein embeddings** as a remote MCP tool (credited in the paper's supplement); led technical integration discussions with CZI Biohub

**Teaching** — Lead instructor, HMS Core for Computational Biomedicine workshop *AI Scientists with ToolUniverse* (Oct 2026), ~55 physicians, faculty, and PhD students

---

### Kempner Institute, Harvard — ML Research Engineer Intern, Multimodal AI _(Jun – Sept 2025)_

Advised by [Yilun Du](https://yilundu.github.io/) & [Sham Kakade](https://shamulent.github.io/).

- **Findings from 50+ ablations:** text-aware image tokenizers beat text-blind ones; Mixture-of-Transformers fusion with knowledge-preserving freezing improves out-of-domain generalization; cross-modality transfer is limited without tightly aligned representations (image→text stronger than text→image)
- **Led the VQA benchmarking stack** for ChartQA, RealWorldQA, MMT-Bench, MathVista, DocVQA, and TextVQA: dataset factories, OCR/table serialization, and scorers (relative-error, ANLS, MCQ)
- **VLM infrastructure:** configurable query-key normalization, Qwen3-8B cross-attention fusion with selective freezing, a YAML scheduler registry; multi-node FSDP/DDP training on H100s (Slurm, W&B)

---

## Selected projects

### [find_pics](https://github.com/rezashamji/find_pics) — on-device photo search for iPhone
Search your photo library in plain English, entirely on the phone (Swift, Core ML). Unlike typical search, it tells you what it might have missed: a 95% lower bound on how many matching photos it found. ~70K lines, 410 tests.

### [ChainEnv RL Benchmarks](https://github.com/rezashamji/jax-chainenv-benchmarks) (JAX)
Built as a trial project for FLAIR (Jakob Foerster's lab, Oxford), which led to a research-visitor offer. A tunable 1-D chain for probing exploration under sparse rewards, comparing PPO, PQN, DDPG, and SAC; it shows that as difficulty rises, learning becomes exploration-limited rather than optimizer-limited. Built on the [PureJaxRL / purejaxql](https://github.com/mttga/purejaxql) codebase.

---

## Writing

- **[How AI Actually Works](https://rezashamji.substack.com/p/how-ai-actually-works)** · *Substack, May 2026*
  AI from the ground up, through the math, with no prerequisites: Vision Transformers from pixels → patch embeddings → attention → vision-language models.
- More at [rezashamji.substack.com](https://rezashamji.substack.com).

---

## Honors & service

- Best Poster Award (3rd place), HMS DBMI Science Day 2026
- IPN Momentum Founders Cohort, 2026
- Harvard Class Program Marshal, Class of 2025
- Aga Khan community service (2015–present): Youth & Sports Board, Northeast coordinator (2026–27); designed and led a week-long youth program for 130 participants

---

## Education

**Harvard University** — A.B. in Computer Science (Secondary in Economics), *May 2025* · Language Citation in Chinese

**Languages:** English (native) · Mandarin (fluent)

---

## Contact & links

- Email: [rezamshamji@gmail.com](mailto:rezamshamji@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/rezashamji/) · [GitHub](https://github.com/rezashamji) · [X](https://x.com/Reza_Shamji) · [ORCID](https://orcid.org/0009-0009-3090-0556)
- **CV:** [Download (PDF)](/Reza_Shamji_CV.pdf)

*I'm always glad to talk with people working on verifiable reasoning, RL for language agents, or formal approaches to agency and decision-making.*
