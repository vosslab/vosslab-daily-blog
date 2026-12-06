---
date: 2026-11-11
slug: thematic-lowercase-slug
generator_run: stage6-a7d165132d3d8d7ed62306db-batch-1-writer-3
evidence_manifest: evidence.json
editorial_projection: editorial_projection.json
---

# Make the Work Inspectable

Today I kept returning to a simple question: how much of the path from input to result can I make visible to the next person? The most satisfying work was not just producing an image, a count, or a classroom animation, but making the choices behind it easier to inspect. <!-- evidence: ev-d2784a788cc3afd7, ev-01725851f9b88ee2, ev-fe8543e03dec6c60 -->

<!-- more -->

## Before the first pixel

In [vosslab/goodsell-oxillustrate-rs](https://github.com/vosslab/goodsell-oxillustrate-rs), I built a native Rust library and `illustrate` command-line tool for turning molecular structures into images. What interests me most is that the rendering story begins before the renderer draws anything. A structure can contain multiple models, alternate atom positions, assembly metadata, and distinct author and label identities. Choosing which of those facts to keep is already part of making the picture.

I made those choices explicit: first-appearing model selection; residue alternates selected by mean occupancy, with lexical tie-breaking; shared blank-location atoms retained; hydrogen, deuterium, and water hidden by default. The tool accepts PDB, PDBx/mmCIF, and PDBML XML, including gzip-compressed inputs. Those rules sit alongside the scene preparation and rendering math, rather than disappearing into an undocumented image pipeline. <!-- evidence: ev-d2784a788cc3afd7 -->

![Lambda repressor bound to DNA rendered by oxillustrate](2026-11-11/vosslab-goodsell-oxillustrate-rs-d88308fcfffc-lambda_dna.webp)

I especially enjoyed giving the project a deterministic Fortran oracle and a reference mathematics specification. All 19 oracle masks match; for smaller scenes, atom ownership is preserved, depth error is at most 0.0000128 pixel, and RGB differences are at most one byte. Then hemoglobin complicates the easy story in a useful way: 900 of 691,500 RGB pixels differ. The differences trace to deliberate structural identity changes and source/native precision. In particular, stable subunit identities connect each heme to its protein chain, while removing legacy chain-run outline arcs. A mismatch is not automatically a bug; sometimes it is evidence that the new implementation is making a more meaningful choice. <!-- evidence: ev-d2784a788cc3afd7, ev-3ecc4254eb128688 -->

## A result has to travel

That question followed me into [vosslab/protein-structure-animator](https://github.com/vosslab/protein-structure-animator). A rendered frame is not yet a teaching resource. Someone has to prepare a structure, render it, encode it, and get it to play in the software used for class. I moved the toolbox from plans into documented examples for 3N0G, hexokinase closure, and GroEL rotation, with guides for native tools, structure preparation, Mol* rendering, and media encoding.

A small but telling surprise came at the handoff. Mol* screenshot dimensions needed correction through its native viewport-values setter; 3N0G images were verified at 640 by 640. The other example outputs needed fresh replay and re-encoding before I could accept them. Then, in actual Impress slideshows, GIF and MP4 played, but animated WebP appeared blank in the tested version. GIF also looked slower than MP4, though I did not measure the frame rate. That is not a verdict on every presentation app. It is a reminder that the classroom screen is part of the pipeline, not an afterthought. <!-- evidence: ev-fe8543e03dec6c60 -->

![Hexokinase closure animation preview](2026-11-11/vosslab-protein-structure-animator-d6a0fd11e0cd-hexokinase_closure_demo.webp)

There was another boundary upstream: a tested ChimeraX mmCIF trajectory export repeated coordinates. I preserved the original mmCIF inputs, and I recorded the checked PDB handoff only as an observation for that release. A polished animation can show that something rendered; it cannot, by itself, prove every step from structure to motion is sound. I like that these checks make the example more trustworthy without pretending to settle behavior beyond what I actually tested. <!-- evidence: ev-fe8543e03dec6c60 -->

## Keep the count attached to the image

In [vosslab/red-dead-cell-counter](https://github.com/vosslab/red-dead-cell-counter), the movement was from an automatic number toward a workbench. The browser-local TypeScript interface and Rust/WebAssembly detector now let someone move among Raw, DoG, and Threshold views, inspect overlays with shared zoom, tune a single image, and then carry files, counts, and settings into batch processing and CSV export. I wanted the count to stay connected to the image and detector settings that produced it.

The shared defaults—10-pixel diameter, `k` of 4, and response threshold 0.10—were measured against eight real calibration images and human reference counts. The tuning work looked at touching fluorescent objects, parameter sensitivity on real crops, and fixed versus image-adaptive DoG cutoffs. That is a meaningful start, not proof that the defaults generalize to every sample.

I also liked finding a way to make comparison trials do less repeated work without changing their results. Prepared images and the latest DoG response are reused for threshold-only trials. On the documented A501/H501 benchmark, comparison time fell by 29.4% and transferred image bytes by 95.2%, with identical counts. Those gains are bounded to that workload; the next useful test is broader calibration across more varied images and human reference counts. <!-- evidence: ev-01725851f9b88ee2 -->

![Batch analysis in the Red Dead Cell Counter](2026-11-11/vosslab-red-dead-cell-counter-890b5721efff-batch.webp)

## Edits, handoffs, and limits

Two spreadsheet projects had the same practical concern in a quieter form. In [vosslab/biostats-tutorial-builder](https://github.com/vosslab/biostats-tutorial-builder), I extended the Caffeine worksheet's formula capacity to 100 observations without treating empty slots as missing data. Regression includes a row only when both predictor and response are present. Disposable LibreOffice Calc copies passed 13 baseline cases and 24 append-or-middle-clear cases without formula edits. Google Sheets import and calculation remain unverified, and the release still needs rebuilding and a visual check of its quadratic formula.

In [vosslab/biology-problems](https://github.com/vosslab/biology-problems), two Dr. Caffeine assignments ask students to replace 25 paired sleep-and-exam-score observations in the completed tutorial sheet and report R-squared, graded within an absolute tolerance of 0.001. The tutorial teaches the workflow; the assignment asks students to apply it to new data. I also kept the export checks focused on durable behavior: a failed export should preserve saved question text, propagate the error, and clean up staging files. The full suite reported 6,349 passing tests. Blackboard import and live Google Sheets behavior are still open, so the authored assessment and its delivery path are not yet the same claim. <!-- evidence: ev-a3f78b2c1089bffa, ev-345720ba61ba6f6d, ev-5051f929dafa4b27, ev-b5b2c41701f2a693 -->

I applied the same boundary-by-boundary thinking to [vosslab/screenshot-ai-renamer-macos](https://github.com/vosslab/screenshot-ai-renamer-macos). Empty, truncated, or duplicated captions came from a GPU-to-CPU token synchronization problem; looping screenshot captions called for greedy decoding; and unsupported Torch versions needed to be caught before model loading or warmup. A fresh-process production-adapter run passed five generated-image captions, five screenshot captions, and two custom visual queries on the tested MPS setup. Torch remains temporarily constrained to the 2.14 line because the available Kestrel bridge wheel does not support 2.15. That compatibility limit matters as much as the passing run. <!-- evidence: ev-d2d0f1dd035ef15b -->

Finally, [vosslab/battery-control](https://github.com/vosslab/battery-control) gained 22 hourly history rows pairing ComEd prices and cutoffs with state of charge, energy flows, and control settings. At 16:00 on November 10, the recorded price was 30.3 against a cutoff of 5.5; two hours later it was 4.8. State of charge went from 92 at 14:00 to 52 the next morning, then rose to 59 by 10:00. Those numbers make a stretch of operation easier to examine, but they do not show that a specific command caused the changes or that the reserve strategy performed as intended. The next thing I want is a closer analysis of the history alongside the control logic, not a conclusion drawn from a striking timeline alone. <!-- evidence: ev-1b27462e8dfbfc5f, ev-ee99d6b710ea30c0 -->

Across a very different set of projects, the day's thread was making the route to an output easier to follow: a structural decision behind a pixel, detector settings behind a count, a file format behind a classroom animation, or a paired observation behind a statistic. I enjoy this work because the evidence makes the tools more usable and the claims more honest. There is still plenty I want to try next: wider image calibration, more environments for the animation and spreadsheet handoffs, compatibility beyond the tested Photon setup, and physical x86_64 execution plus remote CI for `oxillustrate`. The useful result today is not that every question is settled; it is that more of them can now be asked precisely. <!-- evidence: ev-01725851f9b88ee2, ev-1b27462e8dfbfc5f, ev-a3f78b2c1089bffa, ev-d2784a788cc3afd7, ev-d2d0f1dd035ef15b, ev-fe8543e03dec6c60 -->

## Project coverage

- [vosslab/battery-control](https://github.com/vosslab/battery-control)
- [vosslab/biology-problems](https://github.com/vosslab/biology-problems)
- [vosslab/biostats-tutorial-builder](https://github.com/vosslab/biostats-tutorial-builder)
- [vosslab/goodsell-oxillustrate-rs](https://github.com/vosslab/goodsell-oxillustrate-rs)
- [vosslab/protein-structure-animator](https://github.com/vosslab/protein-structure-animator)
- [vosslab/red-dead-cell-counter](https://github.com/vosslab/red-dead-cell-counter)
- [vosslab/screenshot-ai-renamer-macos](https://github.com/vosslab/screenshot-ai-renamer-macos)
