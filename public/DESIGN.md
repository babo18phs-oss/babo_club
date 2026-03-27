```markdown
# Personal Brand Design System: Park Hyo-su (박효수)

## 1. Overview & Creative North Star: "The Digital Luminary"
This design system is built to position Park Hyo-su not just as a professional, but as a visionary curator of digital spaces. Moving into 2026, the "standard" boxy web is dead. Our Creative North Star, **"The Digital Luminary,"** focuses on depth, light emission, and intentional asymmetry. 

We reject the "template" look. Instead of rigid grids, we use **Tonal Layering** and **Atmospheric Depth**. The experience should feel like high-end editorial glass—heavy, expensive, and illuminated from within. We prioritize the "breathing room" of large-scale typography against a midnight canvas, punctuated by neon "energy" accents that guide the user’s eye.

---

## 2. Colors & Materiality
The palette is anchored in a deep midnight foundation (`surface: #10141a`), allowing the secondary neon and tertiary acid-greens to act as light sources rather than just colors.

### The "No-Line" Rule
**1px solid borders are strictly prohibited for sectioning.** 
Structural separation must be achieved through:
- **Background Shifts:** Moving from `surface` to `surface-container-low` to define a new content area.
- **Negative Space:** Utilizing the `20` (7rem) or `24` (8.5rem) spacing tokens to create a cognitive break between concepts.

### Surface Hierarchy & Nesting
Treat the UI as physical layers of smoked glass. 
- **Base Layer:** `surface` (#10141a).
- **Secondary Content:** `surface-container` (#1c2026).
- **Floating Modals/Cards:** `surface-container-high` (#262a31).
- **Nesting:** When placing a card inside a container, the card should be `surface-container-highest` to create a natural "lift" through luminance, never through a stroke.

### The "Glass & Gradient" Rule
For high-impact elements (Hero headers, CTAs), use **Glassmorphism**. Combine `surface_variant` at 40% opacity with a `backdrop-filter: blur(20px)`. 
**Signature Texture:** Apply a linear gradient from `primary` (#c3c6d7) to `primary_container` (#0a0e1a) at a 135-degree angle for main buttons to give them a "machined metal" sheen.

---

## 3. Typography: Editorial Authority
We utilize a tri-font system to create a sophisticated hierarchy that feels custom-tailored.

*   **Display & Headlines (Space Grotesk):** This is our "Statement" font. Bold, wide, and futuristic. Use `display-lg` (3.5rem) for hero statements with tight letter-spacing (-0.04em).
*   **Body (Manrope):** Chosen for its technical yet approachable Swiss-style legibility. `body-lg` (1rem) is the workhorse for all professional copy.
*   **Labels (Plus Jakarta Sans):** Used for "metadata" or micro-copy. These should often be in uppercase with increased letter-spacing (0.1em) to feel like a premium fashion brand.

**Hierarchy Strategy:** 
Pair a `display-md` headline in `on_surface` with a `label-md` uppercase sub-header in `tertiary` (#a0d800) to create an immediate "High-Tech Professional" vibe.

---

## 4. Elevation & Depth
In this system, elevation is a measurement of light, not shadow.

*   **The Layering Principle:** Depth is achieved by "stacking." A `surface-container-lowest` (#0a0e14) section can act as an "inset" well for a code block or a quote, creating a sense of carved-out space.
*   **Ambient Shadows:** If an element must float (e.g., a floating navigation bar), use a shadow with a 40px blur and 4% opacity. The shadow color must be a tint of the background, never pure black.
*   **The "Ghost Border" Fallback:** If a divider is required for accessibility, use the `outline_variant` (#46464c) at **15% opacity**. It should be felt, not seen.
*   **Claymorphism Touch:** For interactive chips or cards, use a very subtle inner shadow (1px, top-left, white at 10% opacity) to give the edge a soft, 3D "clay" feel without looking like a toy.

---

## 5. Components

### Buttons: The Kinetic Trigger
*   **Primary:** Gradient from `primary` to `secondary_container`. `xl` roundedness (0.75rem). On hover, the `secondary` neon (#e6feff) should "glow" via a soft outer shadow.
*   **Tertiary:** No background. Bold `label-md` text with a `tertiary` (#a0d800) underline that expands from the center on hover.

### Cards: The Content Vessel
*   **Styling:** Background `surface-container-low`. No borders.
*   **Interaction:** On hover, the card should transition its background to `surface-container-high` and shift -4px on the Y-axis. 
*   **Rule:** Forbid the use of divider lines inside cards. Use Spacing `3` (1rem) to separate the title from the body.

### Inputs: The Sophisticated Entry
*   **Surface:** `surface-container-lowest`. 
*   **Active State:** The bottom border animates into a `secondary` (#e6feff) "laser line."
*   **Error State:** Use `error` (#ffb4ab) only for the helper text and a 2px left-accent bar, not a full red box.

### Signature Component: The "Status Glow"
A small `tertiary` (#a0d800) dot next to "Available for Projects" in the header, using a CSS pulse animation to mimic a "live" breathing light.

---

## 6. Do’s and Don’ts

### Do:
*   **Embrace Asymmetry:** Place a `display-lg` headline on the left and a small `body-md` paragraph on the far right of a grid to create editorial tension.
*   **Use the Spacing Scale:** Stick strictly to the `10` (3.5rem) and `16` (5.5rem) tokens for vertical section padding to ensure a premium, spacious feel.
*   **Micro-interactions:** Every link should have a 200ms ease-out transition on color change.

### Don’t:
*   **No 100% White:** Never use #FFFFFF. Use `on_surface` (#dfe2eb) to prevent eye strain and maintain the "midnight" mood.
*   **No Centered Text Blocks:** Avoid centering long passages of body text. It breaks the "Curated Editorial" look. Keep it left-aligned or use wide-column layouts.
*   **No Sharp Corners:** Avoid `none` or `sm` roundedness unless it's for a very specific technical data point. Use `xl` (0.75rem) as the standard for a friendly, modern "clay" feel.