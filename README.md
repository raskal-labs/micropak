# Micro-Pak

A compact, three-row unicase FIGlet font by **raskal**. Designed for terminal titles, status displays and compact text interfaces using Unicode half-block characters.

![Micro-Pak rendered using the original six-row pixel grid](assets/micropak-specimen.svg)

**[Download v1.1.1](https://github.com/raskal-labs/micropak/releases/tag/v1.1.1)** · **[Interactive specimen](https://raskal-labs.github.io/micropak/)**

## Features

- Three terminal rows tall; block and half-block glyphs.
- Printable ASCII input; lowercase letters intentionally use their uppercase glyphs.
- Legacy German FIGlet slots are zero-width placeholders; other extended characters are not supported.
- Requires a UTF-8 terminal and a monospace font with block-drawing glyphs.

## Design study: a grammar of constraints

Three terminal rows give Micro-Pak six logical pixel positions vertically, using the upper and lower halves of Unicode block characters. Every uppercase letter uses the lower five positions: the first half-row is clear, establishing a constant five-pixel cap height. Most letters fit three visible columns, followed by a spacing column. J, N and Q use four visible columns; M and W use five. Lowercase maps to the same glyphs.

![Diagram of Micro-Pak's three terminal rows, five-pixel letter height and variable glyph widths](docs/assets/design-grid.svg)

Within that footprint, repeated construction choices make a family of letterforms rather than a collection of isolated shapes. Strokes are generally one logical pixel thick; corners, apertures, counters, junctions and changes of direction do the distinguishing work.

![Micro-Pak's eight glyph families, rendered from the released font](docs/assets/glyph-families.svg)

### Consistency without uniformity

| Related forms | What the released design demonstrates |
| --- | --- |
| **B D P R** | Bowl and stem relationships. B and D use clipped right corners; P has a squared cap, and R combines the clipped cap with a diagonal leg. |
| **C G O Q U** | Open and closed forms share compact contours; gaps and tails distinguish them. |
| **E F L T** | Horizontal strokes and terminals carry identity with very little material. |
| **A H K R** | Different junctions and negative spaces separate letters with related vertical frameworks. |
| **M N V W X Y** | Extra width in M, N and W accommodates diagonal structure instead of squeezing every letter into three columns. |
| **I J T 1** | Caps, feet and stem placement give the narrow central-stem forms different identities. |
| **S 2 3 5 Z** | Directional changes are expressed through compact horizontal and diagonal structures. |
| **0 6 8 9** | Similar bowl forms use distinct openings and counters; zero's wider outline separates it from O. |

The trade-off is deliberate in effect: strict uniformity would make related shapes harder to distinguish, while too many exceptions would weaken the typeface's cohesion. In a five-pixel letter, even a small contour decision can communicate curvature, a junction or a terminal.

This is a visual reading of the existing v1.1.1 glyphs, not a claim of measured legibility or a reconstruction of undocumented original design intentions. The illustrations retain the original released forms.

## Quick start

With FIGlet installed, download `micropak.flf` from the latest release and run:

```sh
figlet -f ./micropak.flf "hello"
```

To install for your own user without root access:

```sh
mkdir -p ~/.local/share/figlet
curl -fL https://github.com/raskal-labs/micropak/releases/download/v1.1.1/micropak.flf -o ~/.local/share/figlet/micropak.flf
figlet -f ~/.local/share/figlet/micropak.flf "hello"
```

On Debian and Ubuntu use `sudo apt install figlet`; on Fedora use `sudo dnf install figlet`; on macOS use `brew install figlet`.

## Release integrity

`micropak.flf` is the preserved v1.1.1 source from September 19, 2026. The embedded FIGfont comment retains its original “Version 1.1” label; the release identifier follows the saved source filename.

Verify the file with `sha256sum -c SHA256SUMS` from its directory on Linux, or `shasum -a 256 -c SHA256SUMS` on macOS.

## Author

Copyright © 2026 raskal · raskal-labs.
