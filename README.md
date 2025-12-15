# St. Lawrence County Local Food Preservation Guide

## Why This Exists

People often receive unexpected fresh food—from food pantries, neighbors, or community gardens—and don't know what to do with it before it spoils. They may have limited time, limited kitchen tools, and no prior experience with food preservation.

**This app solves a simple problem:** Help someone with 15-60 minutes and basic kitchen equipment figure out how to save food they already have, using what they already own.

This is not a recipe app. It's a decision-support tool that meets people where they are.

---

## Who This Is For

- People receiving food from pantries or community sources
- Households with limited kitchen equipment
- Anyone new to food preservation
- Extension volunteers and pantry staff who want a simple tool to share

**We assume:**
- Limited time (15, 30, or 60 minutes)
- Basic tools only (stove, pot, knife, fridge, maybe a freezer)
- Low kitchen confidence
- High stress, fragmented attention

**We don't assume:**
- Special equipment (pressure canners, dehydrators, vacuum sealers)
- Accurate measuring
- Prior food preservation knowledge
- Reliable internet during cooking

---

## How It Works

The app guides users through a 5-step flow:

### Step 1: Select Food
User picks what they have (currently: leeks).

### Step 2: Triage Check
Quick visual check—is the food still good, or has it spoiled? Users tap an image that matches what they see. Spoiled food leads to a gentle "discard" screen with reassurance.

### Step 3: Tool Inventory
User checks what kitchen tools they have available:
- Stove or hot plate
- Pot
- Knife
- Fridge
- Freezer

### Step 4: Time Available
User selects how much time they have right now:
- 15 minutes
- 30 minutes
- 60 minutes

### Step 5: Personalized Recommendation
Based on tools and time, the app shows:
- Step-by-step instructions
- What they'll end up with
- Safety warnings
- A completion button

After completion: confetti celebration + recipe ideas for using their preserved food.

---

## Decision Logic (Leeks)

| Time | Required Tools | Path | Storage | Outcome |
|------|---------------|------|---------|---------|
| 60 min | Knife, Stove, Pot, Freezer | Blanch & Freeze | Freezer | Better texture when cooked later |
| 30 min | Knife, Freezer | Chop & Freeze | Freezer | Ready for soups, stews, sautés |
| 15 min | Knife, Fridge | Quick Store | Fridge | 1-2 weeks fresh storage |
| 15 min | Knife, Stove | Cook & Use Today | Immediate | A simple dish to eat now |

**Priority:** The app picks the best storage option the user qualifies for:
1. Freezer paths (longest preservation)
2. Fridge paths (medium preservation)
3. Use today (no preservation needed)

If someone has 60 minutes but no freezer or fridge, they'll get "Cook and Use Today" with simple serving suggestions.

---

## Safety First

- Spoiled food always leads to "discard" (never try to save it)
- Clear warnings about unsafe practices (e.g., no water-bath canning for low-acid vegetables)
- Reassuring messaging—food spoiling isn't failure

---

## Adding More Vegetables

The app is designed to scale. Each vegetable is a single data file containing:
- Triage criteria (what makes it bad)
- Preservation paths (steps, timing, tool requirements)
- Usage ideas (what to cook with preserved food)
- Safety warnings

To add a new vegetable:
1. Create a new file in `src/data/vegetables/`
2. Add images to `public/images/`
3. Register it in the index file

The UI automatically adapts—no code changes needed.

---

## Current Status

**MVP complete for:** Leeks

**Planned:** Asparagus, Rhubarb (early-season Zone 4 crops)

---

## Technical Stack

- React 18
- Vite (build tool)
- No external dependencies beyond React
- Works offline once loaded
- Mobile-friendly

---

## Running Locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173` (also accessible on local network for mobile testing).
