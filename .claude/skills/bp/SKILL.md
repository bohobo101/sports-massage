---
name: bp
description: Writes a ready-to-paste prompt for the Claude in Chrome browser extension, using the context of the current conversation. Use when the user types /bp or asks for a prompt to do something in the Claude browser extension.
---

Write one prompt B3x can paste into the Claude in Chrome extension to do the task described, or, if none was given, the browser step just discussed. Use what is already in the conversation (site, project name, values, what is already done). Do not ask for context you already have.

Rules:
- Name the site and give the exact starting URL if known (for Firebase, use this app's project ID from `.firebaserc`).
- Number the steps, one action each, using the names on the buttons and menus.
- Say what to stop and ask about before doing it: anything that publishes, deletes, pays or sends.
- Never ask the extension to type or read out passwords or secrets.
- Say what to report back at the end.
- Short, UK English, no em dashes.
- Output only the prompt in one code block, then one line saying what you assumed.
