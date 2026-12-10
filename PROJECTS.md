# Project guide and evidence notes

This guide explains the 14 projects on the single-page portfolio: three featured technical cases and 11 more projects in the filterable library. It is a curated view of substantial or inspectable work, not a claim that every repository is research output. Descriptions were checked against repository code and documentation on 10 December 2026. Source links lead to the candidate's public GitHub repositories. A missing metric means no reproducible public metric was established during this review.

| Project | What the source supports | Source / limitation |
| --- | --- | --- |
| Autonomous landing-zone detection | Landing-region perception prototype in the candidate's CV and aerospace materials, alongside Raspberry Pi/STM32 flight-data work. | [Technical notes](index.html#landing-detail). No public end-to-end source, split, model artifact, or flight validation found; 92.6% is unverified. |
| Forest fire detection | YOLOv8 training, YOLOv10 inference, classifier experiments, dataset config, and training histories. | [Repository](https://github.com/RDXRUD/Forest-Fire-Detection). Reported metrics need run/split mapping. |
| Structural crack detection | Thesis report, poster, fine-tuning notebooks, result files, and a hosted model link. | [Repository](https://github.com/RDXRUD/SHM-Crack-Detection). No result is quoted without reconciling artifacts. |
| Tumor classification | A multimodel training directory. | [Repository](https://github.com/RDXRUD/Tumor-Classification). README lacks dataset and evaluation detail. |
| RAG-HEALTH | PDF ingestion, MiniLM embeddings, ChromaDB, separate retrieval/answer endpoints, and a UI. | [Repository](https://github.com/RDXRUD/RAG-HEALTH). Earlier >90% grounded-answer claim lacks public scored evaluation. |
| RAG-Collab | PDF/Markdown loading, chunking, Hugging Face embeddings, ChromaDB, and Gradio Q&A. | [Repository](https://github.com/RDXRUD/RAG-Collab). Collaborative notebook prototype. |
| Data Analyser | Streamlit CSV upload, LLM-generated graph/summary/question code, and execution modules. | [Repository](https://github.com/RDXRUD/Data-Analyser). Dynamic code execution needs hardening. |
| LLM-CLI | Phi-2 plus PEFT adapter loading and a CLI agent script. | [Repository](https://github.com/RDXRUD/LLM-CLI). No production or benchmark claim. |
| Raspberry Pi voice assistant | Ollama responses, speech recognition, gTTS output, LED and servo GPIO control. | [Repository](https://github.com/RDXRUD/Pi_LLM). gTTS prevents a verified fully offline claim. |
| gloveMouse | Arduino C++ sketch using gyroscope/I²C readings and BLE mouse control. | [Repository](https://github.com/RDXRUD/gloveMouse). No usability or latency study documented. |
| Travelling Salesman simulation | Route generation/evaluation and simulated-annealing search visualization. | [Repository](https://github.com/RDXRUD/Travelling-Salesman-Simulation). No optimality claim. |
| ResumeRover | FastAPI PDF upload/data and text-to-speech endpoints. | [Repository](https://github.com/RDXRUD/ResumeRover). Sparse README; in-memory state. |
| Smart parking system (CSPS) | Flask, Firebase integration, QR generation, parking workflow. | [Repository](https://github.com/RDXRUD/CSPS). Authentication logic is unfinished; prototype only. |
| Balaji Surgicals website | HTML/CSS/JavaScript pages and assets. | [Repository](https://github.com/RDXRUD/Balaji-Surgicals). No business impact claimed. |

## Why these are highlighted

The landing-zone and forest-fire work are closest to perception for autonomous systems. Structural crack detection adds a documented image-model thesis. RAG-HEALTH shows end-to-end AI system design and is useful as a secondary systems case study. Other work demonstrates breadth, but the portfolio presents research relevance separately from implementation breadth.

## Exclusions and follow-up

Small course exercises, forks, and repositories without a clear candidate contribution are linked through the GitHub profile rather than turned into portfolio cards. Local solar-cell and document-processing work remains private and is not uploaded here. Repository READMEs can be expanded later after the candidate confirms ownership, datasets, evaluation setup, and contribution for each project.

## Visual provenance

The single-page portfolio uses source assets where they represent the project: the AQUARIUS aircraft image from the earlier portfolio, fire imagery from `Forest-Fire-Detection`, a model comparison chart from `SHM-Crack-Detection`, the assistant flow from the `Pi_LLM` README, a score-variation plot from `Travelling-Salesman-Simulation`, and a screenshot rendered from the `Balaji-Surgicals` repository website. Each is labeled as a project or repository asset.

For projects without a suitable public image, small SVG diagrams were drawn from inspected source code: RAG-HEALTH, tumor classification, RAG-Collab, Data Analyser, LLM-CLI, gloveMouse, ResumeRover, and CSPS. They are labeled **code-derived diagrams**, not screenshots or experimental results. Earlier generated concept artwork is retained in the working folder for reversibility but is not included in the published build.
