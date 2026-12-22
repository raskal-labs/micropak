# Micro-Pak

A tiny retro FIGlet font for terminals, containers and anyone who's ever forgotten which machine they're on.

![Micro-Pak rendered using the original six-row pixel grid](assets/micropak-specimen.svg)

**[Download v1.1.1](https://github.com/raskal-labs/micropak/releases/tag/v1.1.1)** · **[Interactive specimen](https://raskal-labs.github.io/micropak/)**

## Why Micro-Pak?

It was the early days of AI coding agents, before the GUIs took over. I was learning Linux, building my homelab and falling for the retro, pixel-heavy aesthetic of their terminal interfaces.

I made FIGlet logos for my nodes and containers using ANSI Compact. Great for the first SSH login, not so great every time I entered a container. I stopped displaying them after login, then promptly started losing track of where I was and running commands in the wrong container.

What I needed was a tiny visual signpost: something that said *you've crossed a boundary* without taking over the terminal. AI wasn't much help with the visual side of things back then, so I started copying and pasting block characters into a notes app, building letters by hand. A couple of refinements later, with some AI help, Micro-Pak was born.

![Two terminal banners demonstrating Micro-Pak as a visual signpost when changing environments](docs/assets/terminal-boundary.svg)

## A tiny grid with big personality

- **Three terminal rows, five-pixel letters.** Half-block characters make the most of a very small canvas.
- **Mostly three pixels wide.** J, N and Q take four; M and W take five. They get breathing room when they need it.
- **Unicase.** Lowercase uses the same glyphs as uppercase.

![How Micro-Pak fits a five-pixel letter into three terminal rows](docs/assets/design-grid.svg)

Take a closer look at the families: B and D have clipped corners, P has a squared bowl, R has a diagonal leg, and Q has a tail. The little differences are what give the alphabet its personality — and help the letters stay distinct.

![Micro-Pak's eight glyph families, rendered from the released font](docs/assets/glyph-families.svg)

*Consistency without uniformity. Five pixels, a surprising amount of personality.*

## Features

- Printable ASCII; lowercase maps to uppercase.
- UTF-8 terminal and a monospace font with Unicode block characters required.
- Legacy German FIGlet slots are blank; extended characters are not supported.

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

For a compact hostname banner at the start of a shell session:

```sh
figlet -f ~/.local/share/figlet/micropak.flf "$(hostname -s)"
```

On Debian and Ubuntu use `sudo apt install figlet`; on Fedora use `sudo dnf install figlet`; on macOS use `brew install figlet`.

## Release integrity

`micropak.flf` is the preserved v1.1.1 source from September 19, 2026. The embedded FIGfont comment retains its original “Version 1.1” label; the release identifier follows the saved source filename.

Verify the file with `sha256sum -c SHA256SUMS` from its directory on Linux, or `shasum -a 256 -c SHA256SUMS` on macOS.

## Author

Copyright © 2026 raskal · raskal-labs.
