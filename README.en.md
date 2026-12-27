<div align="center">

<img src="icono.png" width="88" alt="">

# Clipper

**Edit videos by talking to the AI you prefer.**

[Download for Windows](https://github.com/Vanila-Hub/claque-tta/releases/latest) · [Español](README.md)

</div>

![Clipper in Easy mode: chat, video and clip strip](docs/facil.png)

Add your videos, say what you want, and the AI edits in front of you. If you know how to edit, switch to Pro and adjust everything by hand, on the same project.

## Install

1. Get `Clipper-Instalar-….exe` from the [latest release](https://github.com/Vanila-Hub/claque-tta/releases/latest).
2. Open it. It installs by itself, with no administrator rights, and leaves a desktop icon.
3. Press **Connect AI** and pick yours.

You need 64-bit Windows 10 or 11. Nothing else to install.

> **Windows may warn you.** Clipper is not digitally signed yet. If you see "Windows protected your PC", choose *More info*, then *Run anyway*. On a computer with *Smart App Control* turned on, Windows will not open it. Each release includes a `SHA256.txt` so you can check the file is the original.

## What it does

- **Videos from scratch.** 3D characters, places and camera, with 25 styles to choose from. No Blender. If you have no idea, the AI comes up with one.
- **Edit by talking.** Cuts, pace, color, music, text and captions.
- **Edit from the text.** Delete a sentence from what is said and it is cut from the video.
- **Clean up recordings.** Removes silences, filler words and repeated takes.
- **Automatic captions.** Made on your computer. The first time it downloads 490 MB.
- **Copy the rhythm** of a reference video with your own footage.
- **Review and fix.** Finds black gaps, buried voices, unreadable text… and you decide what gets fixed.
- **Export** for TikTok, Reels, Shorts, YouTube and more, or send it to DaVinci Resolve.
- **In English and Spanish.**

Your original videos are never modified.

| Easy or Pro, same project | Pick up where you left off |
| --- | --- |
| ![Pro mode with tracks, layers and settings](docs/pro.png) | ![Home screen with recent projects](docs/inicio.png) |

## Which AI works

| How | Which |
| --- | --- |
| **Inside Clipper, with your key** | Claude, OpenAI, Gemini, OpenRouter and any OpenAI-compatible service (Mistral, DeepSeek, Groq, xAI…) |
| **Inside Clipper, free on your computer** | Ollama and LM Studio, with a model that can use tools. Very small models make more mistakes |
| **From the app you already use** | Claude, Claude Code, ChatGPT and Codex, Gemini CLI, OpenCode, Copilot CLI, VS Code, Cursor, LM Studio, Warp, Antigravity, Qwen Code, Kimi, Factory Droid, Kiro, Devin and Cline |
| **Any other** | If it supports local MCP servers, Clipper gives you the settings to paste |

With a key, you pay that company for what you use. The key is stored encrypted on your computer. To work, the AI you choose receives what you type and the frames it needs to see; with Ollama or LM Studio nothing leaves your machine.

The code and its comments are in Spanish. See [README.md](README.md) for development and credits.

Clipper is not affiliated with the AI companies or programs named here.
