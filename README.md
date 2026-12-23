# NEXUS

**A local-first voice assistant for Windows · In development**

> “Hey Nexus, open Visual Studio Code.”

This public release takes a typed request, finds the corresponding Windows Start menu entry and explains the match. You can preview the result before asking Windows to open anything. The project is being published in stages. The desktop interface and microphone are still part of the local prototype.

## TypeScript migration

The parser, Windows launcher and tests now compile with strict type checking. If you used an earlier version, run the build once and switch from `node apps.mjs` to `node dist/apps.mjs`. The command syntax and preview-first behavior are unchanged.

## Try the Windows launcher

Use Node.js 24 or newer on Windows with Windows PowerShell and Get-StartApps. From the project root, install the development tools and compile the TypeScript sources.

```sh
npm ci
npm run build
```

Edit files in `src/` and rebuild after changes. The compiled launcher in `dist/` uses only built-in Node.js modules at runtime. No API key is required.

**Preview an app lookup**

```sh
node dist/apps.mjs "Hey Nexus, open Calculator"
```

On a machine with a Calculator entry, the result looks like this.

```json
{
  "status": "matched",
  "name": "Calculator",
  "reason": "exact"
}
```

**Request a launch**

```sh
node dist/apps.mjs --launch "Open Calculator"
```

Only a unique match can launch. A requested result means Explorer accepted a process start request. It does not verify that a window appeared.

| Input | How NEXUS handles it |
| --- | --- |
| Open Calculator | Looks for an exact normalized name first |
| VS Code kholo | Tries the Visual Studio Code alias |
| Open Studio | Returns choices if multiple app names share that word |
| Open ../Code | Rejects a path as an app name |
| Open Spotify and play Yellow | Returns the music intent without launching anything |

## How the pieces fit

1. [Parser](src/parser.mts) handles music requests before app names, including common transcription variants and a few Hindi and Hinglish phrases.
2. [Discovery](src/windows/discover.mts) runs a fixed local PowerShell query. [Catalog parsing](src/windows/catalog.mts) filters malformed and maintenance entries. Repeated calls to the same [runner](src/runner.mts) share results for three minutes.
3. [Resolution](src/windows/resolve.mts) prefers exact names, then aliases, then whole words. For an ambiguous result, repeat the command with the full Start menu name. Missing apps may lack a Start menu entry or use another language.
4. [Launch](src/windows/launch.mts) passes the matched catalog ID to Windows Explorer. The command text never becomes a shell command.

## Test without opening apps

The text demo and test suite also run on macOS and Linux. The launcher tests use simulated app entries and a substitute for Explorer.

```sh
node dist/demo.mjs "Hey Nexus, open Spotify and play Believer by Imagine Dragons"
npm run check
npm test
```

The type check runs without writing files. The test command rebuilds the project and runs the compiled tests.

## Public roadmap

- [x] Parse text commands and separate music requests from app launches
- [x] Discover Windows apps, explain matches and support explicit launches
- [x] Migrate the parser, launcher and tests to strict TypeScript
- [ ] Add local speech transcription and measure first-request latency
- [ ] Add opt-in wake listening and spoken replies
- [ ] Connect Spotify and verify the selected track
- [ ] Publish the desktop dashboard and command bar

The next milestone is to feed locally transcribed audio into the same parser and compare cold and warm recognition times.
