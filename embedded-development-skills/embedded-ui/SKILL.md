---
name: embedded-ui
description: Reconstruct a factory embedded screen, prototype or replace a tile or panel, map display coordinates to raw touch, and verify native interactions. Use for head units and similar fixed displays with existing controls and limited resources.
---

# Embedded UI

## Start from what owns the screen

Identify the exact build, resolution and orientation. Map each relevant state to the component that paints it, handles input, and owns the surface. Separate the local launcher from any projected phone view, camera overlay, or independent display processor. Identify which renderer wins on refresh. Editing a static image may have no effect on a screen redrawn by code.

Prefer measured draw calls, layout tables and captured touch events from the same build. Mark inferred geometry. A decoded wallpaper gives an asset size, while a manual's Home screenshot may illustrate another trim. If only firmware is available, use a labelled approximation and identify the smallest missing observation, such as one straight-on photo and a tap on a known control. Keep original assets local unless sharing is authorised.

## Build a testable mockup

Track draw rectangle, raw hit rectangle, icon and caption, pressed state, eligibility, action ID and cancellation for each edited control. Fit the touch transform on known points and check an independent point near another edge. Preserve original controls as a baseline. An empty grid position can still refer to a hidden source or an exhausted label table. Confirm bounds and dispatch for each table before extending a count.

Edit a JSON layout and run the bundled [panel helper](scripts/panel.py) from this skill folder. Use a fresh output path. The generated HTML runs offline with simulated connection controls, a raw touch overlay and a coordinate readout.

```json
{
  "size": [800,480],
  "raw_viewport": [40,0,800,480],
  "tiles": [
    {"id":"radio","label":"Radio","box":[20,50,160,120]},
    {"id":"data","label":"Vehicle data","box":[540,270,176,148],
     "hit":[580,270,176,180],"requires_device":true}
  ]
}
```

`size` is the screen width and height. All rectangles use x, y, width, height with excluded right and bottom edges. `raw_viewport` is the full touch range mapped onto the screen and defaults to screen coordinates. `box` is in screen pixels. `hit` is in raw units and defaults to the transformed box. A derived hit area is a hypothesis. The model supports positive, axis-aligned scaling and translation in a single layer. Normalise swapped or inverted axes first. Model overlapping layers and their priority separately.

Save the layout as `layout.json` and this trace as `events.json`.

```json
[["attach","A"],["down",650,300],["detach"],["attach","B"],["up",650,300],["expect",[]],
 ["down",650,440],["up",650,440],["down",650,300],["up",650,300],["expect",["data"]],
 ["return"],["down",70,60],["up",70,60],["expect",["data","radio"]]]
```

```sh
python scripts/panel.py layout.json --trace events.json --html preview.html
```

Both flags are optional. The trace uses raw integer coordinates. `expect` compares cumulative action IDs. An attach, detach, cancel, return or move outside a target invalidates the press. A device tile is hidden until attach and blocks further actions after launch until return or a connection change. These are example interaction rules. Match the product's actual lifecycle when integrating.

## Demonstrate the change

For a working panel beyond launch, share its state model between the preview and the replay harness. Provide a controllable clock and events for data, disconnect and priority takeover. Verify expiry just before and exactly at the boundary. Explicitly label generated signals and any unimplemented factory actions. The layout helper covers only launcher gestures.

- Compare the real renderer's draw commands or framebuffer with the baseline at normal, pressed, interrupted and restored states. Check pixel format, stride, transparency, allocation limits, and label clipping in longer locales. Verify that neighbouring controls retain their original actions and repaint correctly.
- Replay the same independent inputs against the packaged native handler. Include one-pixel boundaries, drag off and back, caption taps, unplug during press, rapid repeat, a failed launch and factory preemption. Check for exactly one launch and resource release before re-entry.
- Run the browser prototype with touch input as well as a mouse. A touch release can produce a pointer-leave event before the click. Check the final action count for a tap and for an intentional drag-off.
- Report browser, native guest and physical evidence separately. A model pass demonstrates only the specified rules. For a remote owner, name the expected visible transition and the single photograph or short clip that would resolve the highest remaining uncertainty.
