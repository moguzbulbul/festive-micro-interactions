# Festive micro-interactions

Nine small seasonal interactions for existing interface elements. Vanilla JavaScript, Canvas 2D, no runtime packages and no external assets.

**Open `demo.html` to try all nine immediately.** It is a self-contained HTML file and works offline.

To work on the source modules, serve this directory locally:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Then open http://127.0.0.1:4173. Hover, press or pause on an example, or use its **Play** button. **Play all** runs the sequence; the theme button switches between light and dark.

| Trigger | Effect | What happens |
| --- | --- | --- |
| Hover | String lights | A card edge relaxes into a light string. |
| Hover | Icicles | Ice grows beneath the pointer and drops away. |
| Hover | Garland | Needles grow along the border. |
| Press | Snowball switch | The switch thumb gathers snow as it rolls. |
| Press | Tick to tree | A checkmark briefly becomes a decorated tree. |
| Press | Ribbon | Holding a button ties a ribbon; releasing it lets go. |
| Pause | Snowflake | A resting pointer grows a unique snowflake. |
| Pause | Candle caret | An idle text caret lights up; typing blows it out. |
| Pause | Breath | A card fogs over and the pointer wipes it clean. |

## Use an effect in your interface

`index.html` contains the small CSS and markup contracts used by the examples. `micro.js` shows how to attach each effect. Copy the relevant example's markup and styles, then import its effect and the shared runtime:

```js
import { Cell, clock, theme } from './kit.js';
import { tick } from './press.js';

// A host with a .s stage, checkbox .r buttons and .bx icon slots.
// Copy the Tick to tree example's markup and CSS from the demo.
theme(document.documentElement);
const cell = new Cell(document.querySelector('[data-festive-example]'));
tick(cell);

let previous;
function frame(now) {
  const dt = previous === undefined ? 0 : Math.min((now - previous) / 1000, 1 / 30);
  previous = now;
  clock.T += dt;
  cell.frame(dt);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
```

Share one clock and animation loop between multiple cells, as in `micro.js`. After changing your CSS colour tokens, call `theme()` and wake the cells with `cell.wake()`.

The effects use native buttons and inputs. Switch and checkbox states update immediately. Demo playback yields to real pointer input. The runtime reads `prefers-reduced-motion` when loaded. These are reference implementations: retain your application's own state, event handlers, focus behavior and component cleanup when integrating them.

## Use it as a skill

`SKILL.md` tells a coding agent which effect fits which part and how to attach it. For Claude Code:

```sh
git clone https://github.com/moguzbulbul/festive-micro-interactions ~/.claude/skills/festive-micro-interactions
```

> Use festive-micro-interactions on our task list. Only the checkboxes, until 6 January.

## Files

- `kit.js`: drawing utilities, palette, pointer state and demo clock.
- `hover.js`: lights, icicles and garland.
- `press.js`: switch, checkmark and ribbon.
- `wait.js`: snowflake, caret and fog.
- `micro.js`: gallery markup and initialization.
- `index.html`: source demo and shared styles.
- `demo.html`: bundled offline demo.

No service credentials, signup system, email sender, site assets or customer data are included.

## License

[MIT](LICENSE)
