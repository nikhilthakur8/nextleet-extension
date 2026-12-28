# NextLeet Sync

Chrome extension that reads your solved LeetCode questions, so NextLeet can tick them on your company sheets.

It only reads the list when NextLeet asks for it. It never sees your password and stores nothing.

## Try it locally

1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and choose this folder.
3. Sign in to LeetCode in the same browser.

## Message

NextLeet sends `{ type: "get-solved-questions" }` and gets one of these back:

- `{ username, solved: ["two-sum", "lru-cache"] }`
- `{ error: "signed-out" }`
- `{ error: "failed", message }`
