# Multiply Mountain

**Climb to the top, one fact at a time!**

Multiply Mountain is a times-tables flashcard app for kids. It covers the 144 facts from 1 × 1 to 12 × 12. Kids can answer out loud, by tapping, or with the iPad keyboard's dictation mic. The app times every card, so you can see which facts are already automatic and which still need work.

**▶ Play it: [rchomko.github.io/multiply-mountain](https://rchomko.github.io/multiply-mountain/)**

<p align="center">
  <img src="docs/start.png" alt="Start screen with the mountain, ten camps and the player's name tag" width="260">
  <img src="docs/climb.png" alt="Choosing a player and a problem set" width="260">
  <img src="docs/card.png" alt="A flashcard showing 6 × 5 with the number pad" width="260">
</p>

## Why it exists

A parent built it for their fourth grader. Learning the times tables mostly comes down to two things: practicing a little every day, and getting faster at the facts that still feel slow. Most apps have ads or sign-ups, or they hide the useful part: how long each fact took. This app has none of that. It loads quickly and records every run, and the mountain gives a kid something to climb toward.

## What it does

- **Climb the mountain.** Ten mixed sets of 30 cards run from easier to harder, and each finished set reaches the next camp. A full 144-card run, one set per times table, and a "Slowest 20" drill are also included.
- **Answer by voice.** In Chrome on a computer, the child just says the answer. Answers like "one hundred twenty", "one-twenty" and "one two zero" all count. On an iPad, the keyboard's dictation mic does the listening.
- **Ready, Set, Go.** A short countdown runs while the microphone wakes up, and the clock starts on "Go!".
- **Practice Mode.** Ten-minute sessions that repeat the facts still being learned. A fact counts as learned after two correct answers in a row. Hints appear after a few seconds, and each session ends by pointing to the next camp. Practice days are tracked by week.
- **Records.** Every run keeps its date, time, total time and seconds per card, with best, last and full history. Each player's profile shows their slowest facts, practice minutes and streaks.
- **Players and avatars.** Each player gets a profile and a climber they design: hairstyles, caps (forward or backwards), shirts, colors.
- **Versus mode.** Two players race the same cards in turns.
- **Focus music.** Optional background music made in the browser: a steady beat, calm tones or brown noise. It has a mute button and a long-press volume slider.

## Your data stays yours

There are no accounts, ads or tracking. Records are saved in the browser on each device. You can also keep them in a `.multiplymountain` file in a folder you choose (iCloud Drive, for example) so several devices share the same history. The Records screen can save a backup and reset history.

## Install it on an iPad

1. Open the link above in Chrome.
2. Tap the share icon and choose **Add to Home Screen**.
3. It now opens full screen like an app and works offline.

## How it was created

Multiply Mountain was written through a conversation with **[Claude Code](https://claude.com/claude-code)**, Anthropic's AI coding agent. The parent described what they wanted in plain language, starting with "flashcards for my daughter that she can answer by voice and that record how fast she was". Then they tried each version with their kid and asked for changes. Over many rounds, that turned into everything listed above, plus many small fixes along the way:

- the spelling and the name
- a hat that sat too high
- voice answers that stopped after the mic check
- brown noise that was too loud

Some choices behind it:

- **One HTML file, no frameworks.** The whole app is plain HTML, CSS and JavaScript in [`index.html`](index.html). The mountain and the avatars are hand-written SVG. The music is generated live with the Web Audio API, and voice uses the browser's built-in speech recognition. There's no build step and nothing to install.
- **Tested with simulated users.** Each change was checked with Playwright scripts that drive a real Chromium browser. They fake the microphone to "speak" answers and fast-forward the clock to run whole practice sessions. They also throw dropped connections and odd speech results at the voice code.
- **Home Screen web app.** A small build script adds a web manifest, a service worker for offline use, self-hosted fonts and icons, then publishes the result here with GitHub Pages.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app |
| `manifest.webmanifest`, `icons/` | Home Screen name and icons |
| `sw.js` | Service worker, so the app opens offline |
| `fonts/` | Fredoka and Nunito, self-hosted |
| `docs/` | Screenshots for this page |
