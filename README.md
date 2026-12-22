# Micro-Pak

A compact, three-row unicase FIGlet font by **raskal**. Designed for terminal titles, status displays and compact text interfaces using Unicode half-block characters.

```text
▄   ▄ ▄▄▄ ▄▄▄ ▄▄  ▄▄▄     ▄▄▄ ▄▄▄ ▄ ▄ 
█▀▄▀█  █  █   █▄▀ █ █ ▀▀▀ █▄█ █▄█ █▄▀ 
█   █ ▄█▄ █▄▄ █ █ █▄█     █   █ █ █ █ 
```

**[Download v1.1.1](https://github.com/raskal-labs/micropak/releases/tag/v1.1.1)** · **[Interactive specimen](https://raskal-labs.github.io/micropak/)**

## Features

- Three terminal rows tall; block and half-block glyphs.
- Printable ASCII input; lowercase letters intentionally use their uppercase glyphs.
- Legacy German FIGlet slots are zero-width placeholders; other extended characters are not supported.
- Requires a UTF-8 terminal and a monospace font with block-drawing glyphs.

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
