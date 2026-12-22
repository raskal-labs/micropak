# Micro-Pak

A three-row unicase FIGlet font for terminals and TUIs.

![Micro-Pak rendered using the original six-row pixel grid](assets/micropak-specimen.svg)

**[Download v1.1.1](https://github.com/raskal-labs/micropak/releases/tag/v1.1.1)** · **[Interactive specimen](https://raskal-labs.github.io/micropak/)**

## Background

I've been into pixel art since growing up with the Game Boy and Sega Mega Drive. When I started learning Linux and building my homelab, I made FIGlet logos for my nodes and containers. Around the same time, I also became drawn to the TUI aesthetic of early AI coding agents, before their graphical interfaces took over.

ANSI Compact worked well for the initial SSH login, but took up too much space when moving between containers. Limiting the banners to login meant I kept losing track of which container I was in.

I wanted a much smaller visual indicator of a container boundary that kept the pixel-art style. AI wasn't quite up to the visual task at the time, so I assembled the letters by copying and pasting block characters in a notes app, then refined them with AI assistance.

![Two terminal banners demonstrating Micro-Pak as a visual signpost when changing environments](docs/assets/terminal-boundary.svg)

## Terminal examples

| Node login | Container boundary |
| --- | --- |
| ![Coral node login](docs/assets/tui-node.svg) | ![Violet container banner](docs/assets/tui-container.svg) |
| **Coding agent** | **Status dashboard** |
| ![Blue and pink coding TUI](docs/assets/tui-agent.svg) | ![Amber and green status screen](docs/assets/tui-monitor.svg) |

These are illustrative terminal setups, not screenshots of running applications. Every banner uses the original Micro-Pak glyphs.

[Try the colour editor](https://raskal-labs.github.io/micropak/): choose a colour and paint the whole banner, individual words or letters directly in the preview. Copy or download plain UTF-8, truecolour ANSI, or a shell-ready printf command.

## Glyph design

- **Three terminal rows, five-pixel letters.** Half-block characters make the most of a very small canvas.
- **Mostly three pixels wide.** J, N and Q take four; M and W take five. They get breathing room when they need it.
- **Unicase.** Lowercase uses the same glyphs as uppercase.

![How Micro-Pak fits a five-pixel letter into three terminal rows](docs/assets/design-grid.svg)

Within related glyph families, B and D have clipped corners, P has a squared bowl, R has a diagonal leg, and Q has a tail. These differences keep related glyphs distinct.

![Micro-Pak's eight glyph families, rendered from the released font](docs/assets/glyph-families.svg)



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

## Banner installation

| Location | Use |
| --- | --- |
| `/etc/motd` | System-wide post-login message; typically read by SSH/PAM. |
| `~/.bashrc` / `~/.zshrc` | Display each time an interactive shell starts, including container shells. |
| `/etc/profile.d/micropak.sh` | Shared login-shell script on systems that source this directory. |
| `/etc/issue` / `/etc/issue.net` | Pre-login console / configured SSH banner. Prefer plain text. |

For a personal banner exported as ANSI:

```sh
mkdir -p ~/.local/share/micropak
mv ~/Downloads/micropak.ans ~/.local/share/micropak/banner.ans
cat ~/.local/share/micropak/banner.ans
```

Add the last line to your interactive shell startup file to display it automatically. ANSI exports use real ESC bytes and 24-bit RGB; use a UTF-8, truecolour-capable terminal for the intended result. Keep existing startup scripts and MOTD contents intact.

## Release integrity

`micropak.flf` is the preserved v1.1.1 source from September 19, 2026. The embedded FIGfont comment retains its original “Version 1.1” label; the release identifier follows the saved source filename.

Verify the file with `sha256sum -c SHA256SUMS` from its directory on Linux, or `shasum -a 256 -c SHA256SUMS` on macOS.

## Author

Copyright © 2026 raskal · raskal-labs.

