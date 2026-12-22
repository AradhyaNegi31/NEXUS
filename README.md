# NEXUS

**A local-first voice assistant for Windows · In development**

> “Hey Nexus, open Spotify and play Believer by Imagine Dragons.”

I want to say that once, keep working in another window, and hear the song start. The first challenge is understanding that the sentence asks for a song, even though it starts with “open Spotify.”

I'm publishing the local prototype in stages. This first release covers **command parsing**. It takes text and prints the action NEXUS would take. It runs offline without a microphone, an API key, or a Spotify account.

## Try it

From the repository root, use Node.js 22 or later. No packages to install.

```sh
node demo.mjs "Hey Nexus, open Spotify and play Believer by Imagine Dragons"
```

```json
{
  "action": "play",
  "query": "Believer by Imagine Dragons"
}
```

| Try saying this in text | What the parser returns |
| --- | --- |
| Hey Nexus, open Spot Ify! | Open Spotify |
| Spotify kholo | Open Spotify |
| Please launch V S Code | Open VS Code |
| Play Yellow on Spotify | Search for Yellow |
| What is Spotify? | Unknown |

## How it works

[commands.mjs](commands.mjs) handles common transcription variants, app aliases, and a few Hindi and Hinglish phrases. [parser.mjs](parser.mjs) checks for music requests first so the song title survives a combined command. If neither pattern matches, it returns `unknown`.

An app name is a candidate for lookup. It can contain arbitrary input. The demo only prints JSON. A Windows launcher must check the name against installed apps before opening anything.

## Run the tests

```sh
node --test
```

The [test cases](parser.test.mjs) cover combined requests, punctuation, spacing, alternate spellings, and input the parser should ignore.

## Public roadmap

- [x] Parse typed commands and test the results
- [ ] Match names against the Windows app catalog and handle ambiguous matches
- [ ] Add local speech transcription and measure response time
- [ ] Add opt-in “Hey Nexus” listening and spoken replies
- [ ] Connect Spotify and verify which track actually starts playing

The next milestone is a Windows app lookup that can explain why a name matched, ask when two apps share a name, and leave the desktop alone when there is no match.
