---
name: festive-micro-interactions
description: Nine small winter interactions for interface parts that already exist, such as a card, switch, checkbox, button or text field. They wake on hover, press or pause and leave no trace. Use when someone asks for a Christmas, New Year, holiday or winter touch, seasonal polish, an easter egg, or "make it festive" in a web interface. Vanilla JavaScript and Canvas 2D, no dependencies.
---

# Festive micro-interactions

The interface stays exactly as it is. Something seasonal happens only when a person touches it, for a second or two, and then it is gone. That is the whole idea: **no snow falling over the page, no hats on logos, no red and green theme.**

Open `demo.html` in a browser first and try all nine. It works offline.

## Choose

One effect per screen, two at most. Put it where people already go, on something they do often but not all day.

| They do this | On this part | Effect | Call | File |
| --- | --- | --- | --- | --- |
| Hover | a card | String lights: the top edge sags and lights up | `lights` | `hover.js` |
| Hover | a card | Icicles grow under the pointer and drip | `ice` | `hover.js` |
| Hover | a card | Garland: needles grow along the border | `wreath` | `hover.js` |
| Press | switches | Snowball: the knob gathers snow as it rolls | `snowball` | `press.js` |
| Press | checkboxes | The tick becomes a small tree, then a tick again | `tick` | `press.js` |
| Press and hold | a button | A ribbon ties itself, letting go unties it | `bow` | `press.js` |
| Rest the pointer | any area | A snowflake grows around the pointer | `flake` | `wait.js` |
| Pause while typing | a text field | The caret becomes a candle, typing blows it out | `candle` | `wait.js` |
| Rest on it | a card | It fogs over, the pointer wipes it clean | `fog` | `wait.js` |

If the user names no place, suggest `tick` on a list of finished tasks or `candle` in a message field. Leave out payment, error, medical and legal screens.

## Put it in

1. Copy `kit.js` and the one file you need into the project. Serve the page over http, ES modules do not load from `file://`.
2. Wrap the part: a host element with one stage `.s` inside it, and the part inside the stage. Leave about 40 px of free space around the part, because the drawing needs it.

| Effect | Inside `.s` |
| --- | --- |
| `lights` `ice` `wreath` `fog` | the card, class `c`, corner radius 12 px |
| `snowball` | `<button class="r" role="switch">Name<span class="sw"></span></button>`, `.sw` is 42 × 24 px and stays empty |
| `tick` | `<button class="r" role="checkbox"><span class="bx"></span>Name</button>`, `.bx` is 18 × 18 px and stays empty |
| `bow` | `<button id="ship">Name</button>`, about 40 px high |
| `candle` | `<input>` with 14 px padding at the left and `caret-color: transparent` |
| `flake` | anything |

3. The stage and the drawing need this CSS:

```css
.s { position: relative; touch-action: manipulation; }
.s canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 3; }
.gh { display: none; }  /* the cursor of the demo */
```

4. The effects read their colours from these variables on `<html>`: `--ink --mut --dim --paper --panel --card --line --thin --sec --acc --onacc`. Point them at the project's own colours, **written as hex**. In a dark interface set `data-ui="dark"` on `<html>`.
5. Start it. One clock and one loop serve every effect on the page:

```js
import { Cell, clock, theme } from './kit.js';
import { tick } from './press.js';

theme();                                       // again after the colours change, then cell.wake()
const cells = [...document.querySelectorAll('[data-festive]')].map(el => {
  const cell = new Cell(el);
  tick(cell);
  return cell;
});

let last;
requestAnimationFrame(function frame(now) {
  const dt = last === undefined ? 0 : Math.min((now - last) / 1000, 1 / 30);
  last = now;
  clock.T += dt;
  for (const cell of cells) cell.frame(dt);
  requestAnimationFrame(frame);
});
```

## What the app must keep

- **State.** `snowball` and `tick` keep their own state and write it to `aria-checked`. When they start, the second switch is on and the first box is ticked, as in the demo. Set that line in `press.js` from the app's real state (`on: i === 1` in `snowball`, `on: i === 0` in `tick`) and read changes from the button's `click`.
- **Names.** `bow` looks for `#ship`. Change that selector in `press.js` if the button has another id.
- **Calm.** With reduced motion set, several effects stay off and controls change at once. Never switch that off.
- **An end.** Give it a date. Load the files only while the season lasts, for example 1 December to 6 January.

## Before you hand it over

Try it with a mouse, by keyboard and by touch, in light and dark, and with reduced motion on. Check that the control works the same with the effect removed. Tell the user where it is, how to trigger it, and on which day it goes away.
