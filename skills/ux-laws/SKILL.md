---
name: ux-laws
description: Apply 11 UX principles when designing, implementing, changing, or reviewing user interfaces. Use for layouts, components, forms, navigation, themes, and interaction feedback. Check how design choices affect a user's ability to complete the task.
---

# UX Laws

Identify the user's primary task, the decision they need to make, and how they'll know they succeeded. Inspect the surrounding interface and reuse its components, tokens, and interaction patterns. Apply the relevant checks below to the requested change. Preserve intentional counterexamples in teaching material.

## Design and review checks

1. **Affordances & Signifiers** — Make available actions recognizable before interaction. Distinguish selected, available, and unavailable choices. For a size picker, mark the current size and strike through sold-out sizes. Expose both states to assistive technology. Keep essential cues visible on touchscreens.
2. **Visual Hierarchy** — Give the next decision the most prominence. Use position, scale, weight, and contrast to distinguish primary content from metadata. Align values people compare across rows, such as prices or departure times.
3. **Grids, Layouts & Spacing** — Put labels closer to their fields than to adjacent groups. Align repeating edges and preserve reading order as columns collapse. If no scale exists, try 4 px spacing increments and 12, 8, or 4 columns as space decreases.
4. **Typography & Font Sizing** — Use a small set of type roles appropriate to the density of the screen. For large headings, test 1.1–1.2 line height and slight negative tracking. Give body text more room. Check wrapping with long labels and increased text size.
5. **Color Theory** — Build tints and shades around the brand hue. Assign consistent roles to information, success, warning, and danger. Pair color with text, icons, or shape. Check whether someone can identify a failed payment with color removed.
6. **Dark Mode** — In supported dark themes, use lighter surfaces or borders to separate elevated panels from the background. Tune accents for dark surfaces. Check contrast for muted text, field boundaries, focus rings, and selections in each theme.
7. **Shadows** — Use soft, low-opacity shadows to explain elevation. Check that a floating menu remains distinct while its trigger and surrounding context stay visible. Add a boundary if a shadow disappears against the background.
8. **Icons & Buttons** — Match icon size to the label's line height. Give the whole button a comfortable hit area. Start with twice as much horizontal as vertical padding. Emphasize the primary action, keep secondary actions quieter, and name icon-only controls accessibly.
9. **Feedback & States** — Check default, hover, keyboard focus, pressed, disabled, loading, warning, error, and success states where applicable. Prevent duplicate submissions. Preserve input after failure, explain the fix near the field, and announce status changes to assistive technology.
10. **Micro Interactions** — Confirm the actual outcome near the trigger. For example, show “Copied” only after the clipboard write succeeds. Offer a fallback on failure. Preserve the confirmation with reduced motion enabled and keep focus on the control.
11. **Overlays** — Test text over the brightest and busiest image crops. Place a gradient, progressive blur, or backing behind the caption while keeping the subject visible. Recheck contrast when resizing changes the crop.

## Verify the result

- Walk through the primary task at narrow and wide widths. Use the keyboard to check focus order, visible focus, activation, and dismissal. Check touch behavior when relevant.
- For asynchronous actions, simulate a slow response and a failure. Check that users can recover without losing work or repeating a completed action.
- In a review, connect each finding to a specific control, the likely user mistake, its product impact, and a concrete fix. Prioritize blocked tasks and irreversible errors over cosmetic refinements.
- For implementation work, make scoped fixes and repeat the affected checks. Report what you verified and any states you could not exercise. Keep predicted product effects distinct from measured outcomes.

See the [interactive UX Laws guide](https://erfanaref.github.io/ux-laws/) for paired examples of all 11 principles.
