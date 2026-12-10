# NOÉRÉ Design Direction (`DESIGN.md`)

## Brand Identity
- **House:** NOÉRÉ — Independent Luxury Perfume House
- **Flagship Fragrances:** *Midnight Coast* (Extrait de Parfum) & *Rose Veil* (Extrait de Parfum · Women)
- **Tagline:** `FOR EVERY VISION OF YOU`
- **Reference Aesthetic:** Editorial restraint inspired by `corvien.com` — sharp hairline rules, solid matte surfaces, disciplined typography, and tactile physical print cues.

## Forest Luxe Color Tokens
- `--noere-bg`: `#08251D` (Deep Forest — primary canvas & matte navigation)
- `--noere-surface`: `#123B2C` (Emerald Forest — marquee bar, mega-dropdown, elevated drawers)
- `--noere-champagne`: `#D8C19A` (Warm Champagne — primary typography, headlines, hairline borders)
- `--noere-gold`: `#B78B45` (Burnished Brass — deliberate focal accent only: active underlines, key CTAs, promo reveal)
- Light invitation surface (Scratch Modal only): `#F4EBDA` matte cotton-parchment card with `#08251D` ink.

## Anti-AI-Slop Guardrails (Enforced with `.agents/skills/anti-ui-slop` & `.agents/skills/antislop-ui`)
1. **No AI Cliché Icons or Orbs:** Never use `Sparkles`, magic/orb icons, or glowing particle dots.
2. **No Glow / Glass Overload:** Keep surfaces matte; reserve `backdrop-blur` strictly for modal backdrops (`Dose <= 1`). Zero neon/gold outer box-glows (`box-shadow: 0 0 24px ...`).
3. **No Eyebrow Pill Badges Above H1:** Let editorial serif typography carry the hierarchy directly.
4. **No Uniform 3-Card Template Grids:** Structure fragrance showcases around actual flagship products (*Midnight Coast*, *Rose Veil*) with asymmetric editorial pacing.
5. **Single Primary Action per Surface:** Never duplicate action buttons (e.g., one clear `Copy Code` action in the scratch modal footer).
