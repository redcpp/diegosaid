---
title: "Compressing AI Memory with Geometry from 1896"
subtitle: "An 18-million-line repository on the Langlands Program pushed me to test one idea in real code. The first prototype missed by 3.84x; fixing it cut context memory by 6.4x."
excerpt: "What happened when I took a mathematical construction from a new repository and tested it against real language models on my Mac: the early failure, the turn toward Hurwitz quaternions, and why I care about adding a small verified piece on this frontier."
date: 2026-12-29
readMinutes: 7
key: comprimir-memoria-ia-cuaterniones-hurwitz
tags:
  - Artificial intelligence
  - Mathematics
  - Engineering
---

*This essay was written in Spanish. What follows is a translation; the [original](/blog/comprimir-memoria-ia-cuaterniones-hurwitz/) is the one the argument is about.*

## Sixty years after a letter

In January 1967, Robert Langlands, a thirty-year-old mathematician at Princeton, sent André Weil a seventeen-page handwritten letter. In the opening lines he offered that Weil could read it as pure speculation, and if not, he was sure Weil had a waste basket handy (Langlands, 1967). That letter launched the Langlands Program, a web of bridges connecting whole branches of mathematics.

On December 29, 2026, a public repository called `constantterm/gln` appeared on GitHub with more than 18.1 million lines across 129,496 files, signed `12/25/66–12/25/26`. Public discussion focused on its claims around open theorems. What caught my attention was something else: we are on the frontier of innovation, and work that starts in pure mathematics is already opening new branches in computer science.

I wanted to see whether one concrete piece of that material worked off the page, running on real language models on my Mac. It looks like a high-impact area, and it excites me to take part, even in a small way, in how computer science moves forward.

## The memory bottleneck

When you ask a language model to read a long contract or hold a sprawling conversation, the practical limit is usually memory. To generate each new word without recomputing every earlier word from scratch, the model keeps two internal tables of numbers for everything it has already read: keys and values. That working memory is the KV cache.

The longer the text, the larger that cache grows. On a compact model like Hugging Face's `SmolLM2-1.7B`, reading 4,096 tokens in standard 16-bit precision (`FP16`) takes 805.3 megabytes in context memory alone, on top of the model's weights. Compressing that memory without wrecking the answers lets the same hardware handle much longer contexts.

One distinction matters right away. `constantterm/gln` contains two separate layers. The upper layer depends on all of its global proofs holding up, something the mathematical community will take years to verify. The lower layer (`GaussianModel` and integer quaternion arithmetic) is constructive scaffolding that works today, regardless of what happens to the rest of the repository. I worked strictly on that testable layer.

The goal was to compress real in-memory KV caches from 16 bits per number down to exactly 2.500 bits (6.40x less memory) with zero retraining, and measure it against serious baselines at the exact same physical byte budget.

## The first prototype missed by 3.84x

The repository included a primitive called `ChargedBits`, built around symmetric binary registers and reversible four-bit lookup tables. I built a first prototype (`ChargedBits-v0`) and ran it on `Qwen2.5-0.5B-Instruct`, an open model from Alibaba. On clean synthetic distributions it looked good. On a real model it crashed.

To keep the benchmark fair, I implemented `KIVI-2bit` at the exact same 2.500-bit budget, the ICML 2024 reference method for 2-bit KV-cache compression (Liu et al., 2024). Measuring reconstruction error on the real Keys across all 24 layers of `Qwen2.5-0.5B`, my first prototype had 3.84x worse error than KIVI (0.1809 versus 0.0471). On long-context retrieval tests, it got only 12 out of 60 right.

It would have been easy to walk away or hunt for a toy test where the prototype looked better. Instead, I opened all 24 layers of the model to see why it broke.

Layer 0 gave away the cause. In the Qwen2.5 family, Key projections carry large fixed offsets on specific channels: I found channels whose mean was 4.70 times larger than the spread of the data. Any symmetric quantizer centered at zero wastes most of its levels trying to cover that constant shift. KIVI dodged that trap by centering and scaling Keys along each channel and Values along each token.

## Packing four numbers at once

That measurement led me to replace the first version with `ChargedBits-v2` under a strict constraint: not a single extra byte. Every block of 64 numbers still had to fit in exactly 20 bytes of real RAM (16 bytes of `uint8` codes plus 4 bytes for two 16-bit center and scale parameters).

The redesign combined four pieces inside those same 20 bytes:

First, I adopted dual-axis centering (per channel on Keys, per token on Values), stripping away the fixed offset that broke the first version.

Second, before quantizing, I mixed each 64-number block with a parameter-free Walsh-Hadamard orthogonal matrix. An orthogonal rotation turns the block without losing energy and spreads extreme outliers evenly across all 64 positions. On real layers, block kurtosis (a measure of how heavy the extreme spikes are) fell from ranges of 4 to 10 down below 3, close to a clean Gaussian bell curve.

Third came the geometry. Standard quantization rounds each number on its own along a one-dimensional line. Even with optimal 1D rounding for a normal curve (2-bit Lloyd-Max), theoretical mean squared error hits a hard floor of 0.11748 (Max, 1960; Lloyd, 1982). Group four consecutive numbers as a single point in four dimensions, and you can pack space far more tightly.

In 1896, Adolf Hurwitz studied integer quaternions, a four-dimensional lattice known today as $D_4$ (Hurwitz, 1896). That lattice gives the densest regular sphere packing possible in 4D: every sphere touches exactly 24 neighbors. Using its first closed orbits, I built a pure algebraic codebook of 256 points that fits in one byte per four numbers (2 bits per number). With zero training on text, that pure lattice cuts theoretical Gaussian error from 0.11748 to 0.10497 (10.6% lower). Refining those same 256 centroids solely on synthetic Gaussian noise, without ever touching a model or a line of text, drops it to 0.09721 (17.25% lower).

Fourth, I finished each block with two steps of Euclidean scale projection before storing the scale in 16 bits. On real `Qwen2.5-0.5B` layers, Key error fell from 0.1809 to 0.0248: 7.30x better than my first prototype and 1.90x better than KIVI.

## Isolating the geometry and measuring it for real

Lowering error in a single layer can still mislead if the whole model loses coherence on real text. There was also an obvious scientific question: how much of the gain came from the Hadamard rotation, and how much genuinely came from moving from 1D to 4D Hurwitz quaternions.

To isolate that effect, I built an exact control (`Hadamard + 1D NF2`): identical centering, identical Hadamard rotation, identical scale projection, and the exact same 20 bytes per block, swapping only the final step to optimal 1D rounding. I ran the suite on an Apple Silicon M4 across four real models: the `Qwen2.5` scaling curve (0.5B, 1.5B, and 3B) plus Hugging Face's `SmolLM2-1.7B` (Qwen Team, 2024; Ben Allal et al., 2025). That fourth model uses a Llama architecture with no attention biases and 32 KV heads, testing whether the method holds outside Qwen.

I measured English perplexity on `WikiText-2` (how confused the model gets predicting the next word; a smaller increase means higher fidelity), KL divergence against `FP16`, and a strict exact-retrieval test. I hid six-digit passkeys at five depths inside documents of 1,024, 2,048, and 4,096 tokens (60 total trials). I compressed 100% of the document cache to 2.500 bits before showing the question, leaving zero uncompressed document tokens.

| Method (2.500 bits / 6.40x) | Qwen2.5-3B (ΔPPL) | SmolLM2-1.7B (ΔPPL) | Passkey (60 trials) |
| :--- | ---: | ---: | ---: |
| FP16 (reference, 16 bits) | +0.00 | +0.00 | 60/60 (100.0%) |
| Group-INT2 | +31,392.24 | +841.59 | 0/60 (0.0%) |
| Group-NF2 (1D Lloyd-Max) | +19.35 | +36,024.31 | 0/60 (0.0%) |
| ChargedBits-v0 (prototype 1) | +3.90 | +8.06 | 12/60 (20.0%) |
| KIVI-2bit (ICML 2024) | +1.61 | +2.55 | 30/60 (50.0%) |
| Hadamard + 1D NF2 (control) | +0.88 | +1.22 | 41/60 (68.3%) |
| Pure Hurwitz-4D (untrained) | +0.73 | +1.12 | 49/60 (81.7%) |
| Hurwitz-4D VQ (synthetic noise) | +0.60 | +1.08 | 50/60 (83.3%) |

The waterfall came out clear. On long-context passkey retrieval, simple group quantizers failed all 60 trials and KIVI hit half (30/60). Adding centering and 1D Hadamard rotation climbed to 41/60 (68.3%). Swapping only the 1D step for the pure algebraic 4D Hurwitz lattice, with zero training, jumped to 49/60 (81.7%), including 15 of 15 on `Qwen2.5-1.5B` and 15 of 15 on `Qwen2.5-3B`. The version refined on synthetic Gaussian noise reached 50/60 (83.3%).

![Long-context exact passkey retrieval across 4 models (1K to 4K tokens) at exact 2.500 bits per element](/img/hurwitz-kv/retrieval-en.png)

On `Qwen2.5-3B`, perplexity degradation on compressed chunks was +0.60 versus +1.61 for KIVI (2.70x less loss) and 32% lower than the 1D Hadamard control (+0.88). On KL divergence against `FP16`, pure Hurwitz-4D beat both controls on all four models. And on `SmolLM2-1.7B`, whose 4,096-token cache shrank physically from 805.3 MB to 125.8 MB, even the zero-residual per-token variant hit 15 out of 15 passkeys.

![WikiText-2 perplexity degradation and KL divergence at exact 2.500 bits comparing KIVI, Hadamard-1D, and Hurwitz-4D](/img/hurwitz-kv/ppl-ablation-en.png)

## What the audit found and what is missing

A common mistake in compression experiments is simulating quantization noise in `float32` without actually storing compressed bits in RAM. To avoid fooling myself, I built a real physical cache on top of `transformers` that stores only `uint8` bytes and `float16` metadata, inspects every live tensor in memory, and serializes the state to exact raw bytes.

Before trusting any number, I put the whole codebase through a cold adversarial audit aimed at breaking byte counts and catching precision leaks. Round one surfaced nine concrete findings, from a shared-memory edge case on single-head models to separating truly compressed chunks from the initial uncompressed chunk. I fixed all nine, extended side-by-side generation to 192 tokens, and closed with 167 formal tests passing (`pytest` and `Hypothesis`) with zero warnings.

Three real limits are worth stating up front.

First, this is a reference implementation in PyTorch over real physical storage. It saves 6.40x memory at rest and around 5.4x peak KV memory across the 36 layers of a 3B model, because only the active layer unpacks during attention. Because there is no fused Metal, MLX, or Triton kernel yet to multiply queries directly against compressed bytes, decoding is slower than `FP16` today. The experiment proves physical RAM savings and numerical fidelity; production speed is the next step.

Second, the reversible four-bit lookup table carried over from `ChargedBits` is an exact bijection that preserves Shannon entropy to within $10^{-14}$ bits, but does not lower distortion on its own. The accuracy gain comes from dual-axis centering, Hadamard mixing, 4D Hurwitz packing, and scale projection.

Third, on models with large Key biases like Qwen2.5, compressing every token with no local window collapses every 2-bit method. Keeping a recent 64-token streaming window in `FP16` remains necessary there, whereas on bias-free architectures like `SmolLM2-1.7B`, immediate per-token compression already survives.

## The method I am keeping

Beyond the numbers, the exercise reinforced three habits for testing any new technical idea.

Separate what is headline-worthy from what is testable. I looked for the verifiable piece I could run on my own machine today under exact memory budgets, without waiting on years of theoretical review.

Let the first prototype break fast. Watching version one lose 3.84x to KIVI forced me to open the real tensors layer by layer and find the root cause.

Isolate one variable at a time and invite hostile review. Without the `Hadamard + 1D` control I would have credited the Hurwitz lattice with gains belonging to orthogonal rotation. Without the cold audit, real edge cases would have slipped through.

I released the full code under the MIT license on GitHub for anyone who wants to run the 167 tests or reproduce the benchmarks. I also published an interactive Hugging Face Space where you can inspect all 60 retrieval trials, compare generations word by word, or compress vectors live to 2.500 bits in the browser with nothing installed.

## A small piece on the frontier

When I started, I had no idea whether quaternions from 1896 would survive contact with a modern language model. At first they lost by nearly four times. Once I understood why and aligned the geometry with the real structure of the tensors, an idea born in number theory a hundred and thirty years ago beat the 2024 state of the art in the exact same bytes.

I feel lucky to work at a moment like this. We are on a frontier where mathematics and computer science are pushing each other into new ground again. My contribution here is modest: one clean, auditable, open experiment on a single corner of the problem. Sharing it openly, failures and limits included, is my way of being part of that evolution.

## Sources

Consulted December 29, 2026.

- Robert P. Langlands, [Letter to André Weil](https://publications.ias.edu/rpl/paper/43), Institute for Advanced Study, January 1967.
- `constantterm/gln`, [public GitHub repository](https://github.com/constantterm/gln), published December 29, 2026.
- Adolf Hurwitz, *Über die Zahlentheorie der Quaternionen*, Nachrichten von der Gesellschaft der Wissenschaften zu Göttingen, 1896.
- Joel Max, *Quantizing for minimum distortion*, IRE Transactions on Information Theory, 1960; and Stuart P. Lloyd, *Least squares quantization in PCM*, IEEE Transactions on Information Theory, 1982.
- Zirui Liu et al., [KIVI: A Tuning-Free Asymmetric 2bit Quantization for KV Cache](https://arxiv.org/abs/2402.02750), ICML 2024.
- Qwen Team, [Qwen2.5 Technical Report](https://arxiv.org/abs/2412.15115), arXiv, December 2024.
- Loubna Ben Allal et al., [SmolLM2: When Smol Goes Big](https://arxiv.org/abs/2502.02737), Hugging Face, February 2025.
- Diego Anaya, [hurwitz-kv-chargedbits](https://github.com/redcpp/hurwitz-kv-chargedbits) (reproducible code, 167 tests, and adversarial audit), [interactive Hugging Face Space](https://huggingface.co/spaces/redcpp/hurwitz-kv-chargedbits), and [technical preprint PDF](/papers/hurwitz-4d-kv-cache-2026.pdf), December 2026.
