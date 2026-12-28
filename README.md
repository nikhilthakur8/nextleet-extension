# NextLeet Sync

A small Chrome extension that ticks the questions you already solved on LeetCode on your [NextLeet](https://nextleet.com) company sheets.

It works in Chrome, Edge and Brave on a computer.

## Set it up with an AI agent

Paste this into Claude Code, Codex, Cursor or any agent that can run commands:

```text
Set up the NextLeet Sync extension for me.

1. Clone https://github.com/nikhilthakur8/nextleet-extension into my home folder. If it is already there, run git pull in it.
2. Read manifest.json and background.js, and tell me in two lines what the extension can access.
3. Copy the full path of the folder to my clipboard.
4. Tell me to open chrome://extensions, turn on Developer mode, click Load unpacked and choose that folder. Wait until I say it is done.
5. Open https://nextleet.com/docs/leetcode-sync in my browser and tell me to click "Import from LeetCode".

Never ask me for a password, and don't change any browser settings yourself.
```

## Set it up yourself

1. Download it:

   ```bash
   git clone https://github.com/nikhilthakur8/nextleet-extension.git
   ```

   No git? [Download the zip](https://github.com/nikhilthakur8/nextleet-extension/archive/refs/heads/main.zip) and unzip it.

2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose the `nextleet-extension` folder. Keep the folder, because Chrome runs the extension from it.
4. Sign in to [LeetCode](https://leetcode.com) in the same browser.
5. Open [nextleet.com/docs/leetcode-sync](https://nextleet.com/docs/leetcode-sync) and click **Import from LeetCode**.

## What it can access

- It reads your solved questions, their dates and your username from `leetcode.com`, and only when you click Import on NextLeet.
- It never reads your password or cookies, and it stores nothing.
- Only `nextleet.com` can ask it for the list. NextLeet shows you what it found before saving it.

## Update it

Run `git pull` in the folder, then click the reload icon on the NextLeet Sync card in `chrome://extensions`.
