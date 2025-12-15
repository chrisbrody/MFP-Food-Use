# Bare-Bones Food Preservation Project Plan

## Purpose

Build a **constraint-aware, education-first system** that helps people with limited time, tools, and resources safely use and preserve fresh food—starting with early-season crops in Zone 4.

This is not a marketplace, not a charity app, and not a full platform (yet). It is a **proof of usefulness**.

---

## Core Principle

> Teach people how **not to lose food they already have**, using what they already own.

Success = reduced waste + increased confidence.

---

## Non‑Negotiable Constraints

### We WILL assume:

* Time options: **15 / 30 / 60 minutes**
* Tools: **Tier 0 only**
* Kitchen skill: low
* Attention: fragmented
* Stress: high
* Storage: small fridge/freezer

### We WILL NOT assume:

* Buying supplies
* Pressure canners, dehydrators, vacuum sealers
* Accurate measuring
* Prior food preservation knowledge
* Reliable internet during cooking

This is the design contract.

---

## Tool Tiers

### Tier 0 — Bare Bones (default)

* Stove or hot plate
* One pot
* One pan
* Knife (possibly dull)
* Fridge
* Basic bags or reused containers

### Tier 1 — Common Household Extras

* Freezer
* Mason jar or reused jar
* Vinegar + salt

### Tier 2 — Shared / Community (future)

* Community freezer
* Shared canner or dehydrator
* Extension-owned equipment

**All initial instructions must work at Tier 0.**

---

## Phase 1: Scope Lock (DO THIS FIRST)

### 1. Write Assumptions

Document exactly what is assumed and what is not. Do not violate this later.

### 2. Pick ONE Crop

Choose **one early-season Zone 4 crop**:

* Asparagus
* Rhubarb
* Leeks

No others until this works.

### 3. Pick ONE Scenario

Example:

> “A household receives 5–10 lbs of asparagus unexpectedly from a food pantry.”

Everything is built around this scenario.

---

## Phase 2: Tier‑0 Decision Tree (THE PRODUCT)

This is the MVP. No code required yet.

Example structure:

```
What do you have right now?
→ No freezer → Eat fresh / fridge store / quick pickle
→ Small freezer → Chop + freeze raw
→ More time → Blanch + freeze
```

Include:

* Failure modes (slimy, woody, moldy)
* Clear discard rules
* “Overwhelmed?” minimal‑effort fallback

If this tree doesn’t work on paper, software won’t save it.

---

## Phase 3: One Interactive Flow

Translate the decision tree into **5–8 screens max**.

Suggested flow:

1. What food did you receive?
2. What tools do you have?
3. How much time do you have?
4. Best option for *you*
5. Step‑by‑step instructions

No accounts. No gamification. No polish.

---

## Phase 4: Reality Testing

Test with:

* Pantry staff
* Extension volunteers
* One or two constrained households (directly or via proxy)

Ask ONLY:

* Where did this assume too much?
* What step would fail in your kitchen?
* What felt confusing or patronizing?

Ignore “I like it” feedback.

---

## Phase 5: Documentation (Unlocks Funding Later)

Record:

* What worked
* What failed
* What assumptions were wrong
* What you removed

This becomes:

* Grant language
* Proof of impact
* Justification for paid time

---

## What NOT To Do (Yet)

* Do not build a full platform
* Do not chase funding
* Do not design for pressure canning
* Do not attempt food access targeting
* Do not optimize for optics

These kill early-stage projects.

---

## 7‑Day Execution Plan

**Day 1–2**

* Write assumptions
* Pick crop + scenario

**Day 3–4**

* Build Tier‑0 decision tree
* Remove anything fancy

**Day 5**

* Turn into simple interactive flow

**Day 6–7**

* Test with real people
* Rewrite ruthlessly

---

## Guiding Truth

> This is not an app. It is a **translation layer between food and reality**.

Get that right first. Everything else can follow.

---

## Tier‑0 Decision Tree — Leeks (MVP)

### Selected Crop

**Leeks** — chosen for accessibility, longer storage window, and lower failure risk compared to asparagus.

### Scenario

> A household receives **5–8 lbs of leeks unexpectedly** (food pantry, neighbor, surplus). The kitchen is limited. The goal is to avoid waste safely using what is already available.

This decision tree assumes **Tier 0 tools only** and is valid even if the user never progresses further.

---

### Step 1: Immediate Triage (≈ 2 minutes)

**Ask:** Do the leeks smell rotten or feel *slimy* inside the layers?

* ❌ **Yes** → **Discard** (do not try to save)
* ✅ **No** → Continue

> Dirt between layers is normal. Slimy rot is not.

---

### Step 2: What do you actually have?

Check all that apply:

* Stove or hot plate
* One pot
* Knife
* Fridge
* Freezer (any size)

If you have **no stove**, skip blanching options.

---

### Step 3: How much time do you have *right now*?

Pick the smallest honest number:

* ⏱️ **15 minutes**
* ⏱️ **30 minutes**
* ⏱️ **60 minutes**

---

### Step 4: Best Path for You (Tier 0)

#### Path A — 15 minutes / overwhelmed

**Goal:** Buy time

1. Cut off dark green tops (save for stock *or* discard)
2. Trim roots
3. Rinse visible dirt quickly
4. Store whole leeks loose in fridge drawer

**Result:** ~1–2 weeks fresh storage

---

#### Path B — 30 minutes / have freezer

**Goal:** Stop spoilage

1. Slice leeks into rings
2. Rinse thoroughly to remove dirt
3. Drain well
4. Place in freezer bags or reused containers
5. Freeze raw

**Result:** Best for soups, stews, sautés

> Soft texture after freezing is normal and safe.

---

#### Path C — 60 minutes / stove + freezer

**Goal:** Better frozen quality

1. Slice leeks
2. Rinse thoroughly
3. Boil water in pot
4. Blanch leeks **2–3 minutes**
5. Drain and cool
6. Freeze in bags or containers

**Result:** Slightly better texture when cooked later

---

### Step 5: What NOT to do (important)

* ❌ Do **not** water‑bath can leeks
* ❌ Do **not** store wet leeks sealed in the fridge
* ❌ Do **not** ignore slime or strong odor

Leeks are **low‑acid**. Safe canning requires pressure equipment and is **out of scope**.

---

### Step 6: Common Failure Modes (teach explicitly)

* **Mushy after freezing** → Safe; use in soup
* **Strong smell** → Discard
* **Green tops tough** → Use for stock or discard

---

### Minimum Success Rule

> If everything feels like too much: **clean + refrigerate**.

Doing *something small* is better than doing nothing.
