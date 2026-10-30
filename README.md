# CSC 193A — Assignment 5: Fun with JavaScript

The Assignment 5 solution is **fancifymytext.html**, with JavaScript in **fancifymytext.js**. The HTML extends the instructor-provided starter.

## Run

Download the repository and open `fancifymytext.html` in a browser. No installation or build step is needed.

## Controls

- **Text:** a textarea with 4 rows and 30 columns inside a labeled fieldset.
- **Bigger!:** sets the textarea font size to 24pt.
- **FancyShmancy:** makes the text bold, blue, and underlined.
- **BoringBetty:** restores normal weight, black text, and no underline.
- **Moo:** uppercases the text and adds `-Moo` to the last word of each sentence ending in a period. Uses `split` and `join`, as requested.

For example, `Hello world. This is fun.` becomes `HELLO WORLD-Moo. THIS IS FUN-Moo.`. An unfinished sentence is uppercased without a suffix. Empty sentences are preserved.

The assignment's temporary alert exercises are replaced by the final styling behavior, so the finished page does not display test alerts.
