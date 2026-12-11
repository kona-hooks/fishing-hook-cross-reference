# Cross-Brand Fishing Hook OEM Equivalence Dataset & Batch BOM Matcher

[![Live Web App](https://img.shields.io/badge/Live%20Web%20App-GitHub%20Pages-3F208A)](https://kona-hooks.github.io/fishing-hook-cross-reference/)
[![Official 6-Lang Tool](https://img.shields.io/badge/Official%20Tool-konacn.com-0F766E)](https://www.konacn.com/tools/cross-reference/)
[![License](https://img.shields.io/badge/License-MIT%20%2F%20CC--BY--4.0-blue)](LICENSE)

> [中文说明 (README_ZH.md)](./README_ZH.md) · **Live App**: [https://kona-hooks.github.io/fishing-hook-cross-reference/](https://kona-hooks.github.io/fishing-hook-cross-reference/) · **Official 6-Language Tool**: [https://www.konacn.com/tools/cross-reference/](https://www.konacn.com/tools/cross-reference/)

Open-source functional OEM fishing hook cross-reference dataset (**29 verified mappings across 9 global brands**) and zero-dependency **Batch BOM / Inquiry List Matcher** maintained by **JiangXi KONA Industrial Co., Ltd.** (affiliated Gao'an manufacturing base: **Jiangxi Mingo Industrial Co., Ltd.**, 1st Lead Drafting Unit of **QB/T 2927.1-2025**).

## Preview

| Desktop (`1280×720`) | Mobile (`390×844`) |
| :---: | :---: |
| ![Desktop Preview](./assets/preview-desktop.png) | ![Mobile Preview](./assets/preview-mobile.png) |

## Machine-Readable Datasets

- JSON: [`data/hook-cross-reference-2026.json`](./data/hook-cross-reference-2026.json)
- CSV: [`data/hook-cross-reference-2026.csv`](./data/hook-cross-reference-2026.csv)

## Complete 29-Model Cross-Reference Table

| Benchmark Reference | KONA OEM Equivalent | Wire | Verified UTM Lab Data (`GB/T 228.1-2021`) | Official Spec |
| :--- | :--- | :---: | :--- | :---: |
| Owner ST-36BC / Mustad 3551 / VMC 9649 / BKK Fangs-62 | **L20101** (ST36 1X Standard Treble Hook) | `1X` | GB/T 228.1-2021 Lab: 19.22 kgf (42.4 lbf) @ 2# (n=3) | [Spec ↗](https://www.konacn.com/products/l20101-st36-1x-treble-hook/) |
| Owner ST-46TN / VMC 7554 2X / BKK Fangs-63 / Mustad TG76NP | **L20001** (ST46 2X Strong Treble Hook) | `2X` | GB/T 228.1-2021 Lab: 23.97 kgf (52.8 lbf) @ 2# (n=3) | [Spec ↗](https://www.konacn.com/products/l20001-st46-2x-treble-hook/) |
| Owner ST-56TN / BKK Spear-21 / VMC 9626 3X / Mustad KVD 3X | **L21301** (ST56 3X Heavy Treble Hook) | `3X` | GB/T 228.1-2021 Lab: 29.68 kgf (65.4 lbf) @ 2# (n=3) | [Spec ↗](https://www.konacn.com/products/l21301-st56-3x-treble-hook/) |
| Owner ST-66TN / BKK Raptor-Z 4X / Mustad 3566 / VMC 7556 | **L21201** (ST66 4X Offshore Heavy Treble Hook) | `4X` | GB/T 228.1-2021 Lab: 46.72 kgf (103.0 lbf) @ 2# (n=3) | [Spec ↗](https://www.konacn.com/products/l21201-st66-4x-treble-hook/) |
| High-Rigidity Upgrade vs. 3X/4X Round-Shank Trebles | **L22701** (TAS Patented Triangle-Shank Treble Hook) | `3X` | — | [Spec ↗](https://www.konacn.com/products/l22701-tas-patented-treble-hook/) |
| Owner SD-36 / Gamakatsu Double 21 / BKK Frog Double | **L10201** (Hollow-Body Frog Double Hook) | `2X` | — | [Spec ↗](https://www.konacn.com/products/l10201-hollow-frog-double-hook/) |
| Gamakatsu EWG 584 / Owner 5100 Wide Gap Plus / BKK Heavy Cover EWG | **L41101** (EWG Extra-Wide Gap Worm Hook) | `2X` | GB/T 228.1-2021 Lab: 30.60 kgf (67.5 lbf) @ 2/0# (n=1) | [Spec ↗](https://www.konacn.com/products/l41101-ewg-worm-hook/) |
| VMC 7150 Barbarian 90° / Mustad 32746 / Gamakatsu 604 90° | **L50201** (90° Bare Jig Head Hook (Do-It Mold Fit)) | `2X` | — | [Spec ↗](https://www.konacn.com/products/l50201-90-degree-jig-hook/) |
| Gamakatsu 614 / Mustad 32786 / Hayabusa AJI Light-Game Jig | **L51501** (AJ Light-Game Jig Head Hook) | `1X` | GB/T 228.1-2021 Lab: 17.95 kgf (39.6 lbf) @ 3/0# (n=1) | [Spec ↗](https://www.konacn.com/products/jig-head-hooks/) |
| Owner 5177 / Gamakatsu G-Finesse Wacky / VMC 7346 | **L51101** (Wacky & Area Spoon Single Series) | `1X` | — | [Spec ↗](https://www.konacn.com/products/wacky-spoon-hooks/) |
| Mustad 39950NP-BLN Demon Perfect / Owner Mutu 5114 / Gamakatsu 2087 | **H14401** (Demon Perfect 0° Non-Offset Circle Hook) | `2X` | GB/T 228.1-2021 Lab: 107.10 kgf (236.1 lbf) @ 8/0# (n=1) | [Spec ↗](https://www.konacn.com/products/h14401-demon-perfect-circle-hook/) |
| Owner Super Mutu 5127 / Mustad 39941 / BKK Heavy Circle | **H17101** (TAS Triangle-Shank Heavy Circle Hook) | `4X` | GB/T 228.1-2021 Lab: 152.33 kgf (335.8 lbf) @ 10/0# (n=2) | [Spec ↗](https://www.konacn.com/products/circle-hooks/) |
| Owner S-75M / VMC 7237 Inline Single / BKK Lone Diablo Light | **H16401** (Inline Single Replacement Hook) | `2X` | — | [Spec ↗](https://www.konacn.com/products/h16401-inline-single-hook/) |
| BKK Lone Diablo 8091 / Owner S-125M / VMC 7266 Inline Heavy | **H16402** (Kaiju Heavy Inline Single Hook) | `3X` | GB/T 228.1-2021 Lab: 55.05 kgf (121.4 lbf) @ 3/0# (n=1) | [Spec ↗](https://www.konacn.com/products/h16402-kaiju-inline-single-hook/) |
| BKK Diablo 5X / Owner SJ-41 / Mustad 10827 Jigging Assist | **H17302** (Welded-Eye Heavy Jigging Hook) | `4X` | GB/T 228.1-2021 Lab: 87.30 kgf (192.5 lbf) @ 5/0# (n=1) | [Spec ↗](https://www.konacn.com/products/h17302-welded-jigging-hook/) |
| Mustad 3407 O'Shaughnessy / VMC 9170 / Gamakatsu Live Bait HD | **H11001** (O'Shaughnessy Forged Sea Hook) | `2X` | — | [Spec ↗](https://www.konacn.com/products/h11001-oshaughnessy-sea-hook/) |
| Gamakatsu 024 Octopus / Owner 5111 SSW / Mustad 92553 Beak | **H11201** (Octopus Beak Saltwater Hook) | `2X` | — | [Spec ↗](https://www.konacn.com/products/h11201-octopus-hook/) |
| Mustad 7691S / Owner Jobu 5192 / BKK Offshore Tuna | **H19401** (Heavy Offshore Tuna Hook) | `4X` | — | [Spec ↗](https://www.konacn.com/products/h19401-tuna-hook/) |
| Korda Krank / Kurv Shank / Fox Edges Curve Shank / Gardner Mugga | **D12800** (Curve Shank European Carp Hook) | `2X` | — | [Spec ↗](https://www.konacn.com/products/d12800-curve-shank-carp-hook/) |
| Korda Wide Gape X / Fox Edges Wide Gape / Gardner Covert Dark | **D12200** (Wide Gape European Carp Series) | `2X` | — | [Spec ↗](https://www.konacn.com/products/carp-catfish-hooks/) |
| Owner 50188 Iseama / Gamakatsu Iseama / Hayabusa Iseama | **D10050** (Iseama With Ring Hook) | `2X` | — | [Spec ↗](https://www.konacn.com/products/d10050-iseama-with-ring/) |
| Owner 50355 Chinu / Gamakatsu Chinu / Hayabusa Chinu | **D10250** (Chinu With Ring Hook) | `2X` | — | [Spec ↗](https://www.konacn.com/products/d10250-chinu-with-ring/) |
| Owner Maruseigo / Gamakatsu Maruseigo / Mustad Baitholder | **D10350** (Maruseigo With Ring Hook) | `1X` | — | [Spec ↗](https://www.konacn.com/products/d10350-maruseigo-with-ring/) |
| Hayabusa Sode / Sabiki Bare / Gamakatsu Sode / Owner Sode | **D11052** (Sode With Ring Fine-Wire Hook) | `1X` | — | [Spec ↗](https://www.konacn.com/products/d11052-sode-with-ring/) |
| Mustad Catfish Heavy / Gamakatsu Big Cat | **D14000** (Heavy Catfish Hook) | `3X` | — | [Spec ↗](https://www.konacn.com/products/d14000-catfish-hook/) |
| Hanak H450 BL / Ahrex FW550–FW551 / Daiichi 4640 (60° Jig) | **F13801** (60° Barbless Euro Nymph Jig Fly Hook) | `1X` | — | [Spec ↗](https://www.konacn.com/products/f13801-jig-nymph-fly-hook/) |
| Ahrex FW501–FW502 / Tiemco TMC 100BL / Daiichi 1180 Barbless | **F13901** (Fine-Wire Barbless Dry Fly Hook) | `1X` | — | [Spec ↗](https://www.konacn.com/products/f13901-barbless-dry-fly-hook/) |
| Ahrex TP610 / NS110 / Gamakatsu SL12S / Mustad 34007 | **F10001** (Predator Streamer & Saltwater Fly Series) | `2X` | — | [Spec ↗](https://www.konacn.com/products/streamer-salmon-fly-hooks/) |
| Specialty Bent / Custom Offset Circle & OEM Patterns | **Y10001** (Special Circle & Custom Specialty Hook) | `2X` | — | [Spec ↗](https://www.konacn.com/products/y10001-special-circle-hook/) |

## Independent OEM Engineering Notice

This repository is provided strictly for functional geometry, wire-strength class, and application comparison. Mustad®, Owner®, BKK®, Gamakatsu®, VMC®, Korda®, Fox®, Gardner®, Ahrex®, Hanak®, Daiichi®, and Hayabusa® are registered trademarks of their respective owners. JiangXi KONA Industrial Co., Ltd. is an independent OEM/ODM fishing hook manufacturer and is not affiliated with or endorsed by the listed brands.
