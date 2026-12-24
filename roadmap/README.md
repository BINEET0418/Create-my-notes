# AppSec Path

[Open the roadmap](https://bineet0418.github.io/Create-my-notes/roadmap/) · [Practice](https://bineet0418.github.io/Create-my-notes/roadmap/#practice) · [Career kit](https://bineet0418.github.io/Create-my-notes/roadmap/#career) · [Applications](https://bineet0418.github.io/Create-my-notes/roadmap/#jobs)

This self-paced plan takes a Java developer from designing a Spring Boot API through reviewing a feature and preparing evidence for a security engineering interview. The 60 built-in tasks total 72 hours. Spread the six hours each week across two 90-minute sessions and one three-hour session. Optional practice is separate.

| Weeks | Focus | Evidence to keep |
| --- | --- | --- |
| 1–2 | Scope a personal project and model its risks | Request diagram, permission matrix and five verification requirements |
| 3–4 | Implement authentication and ownership rules | Sign-in walkthrough and positive and negative MockMvc tests |
| 5–6 | Validate data and investigate synthetic events | Contract tests, safe error responses and an incident timeline |
| 7–8 | Automate checks and review read-only sharing | Passing CI workflow, feature review and a test for revocation |
| 9–10 | Publish your own demo and explain your contributions | Pinned project, written case study, résumé and profile |
| 11–12 | Apply selectively and practice interviews | Application log, interview feedback and the next 30 days |

## Using the tracker

Select a week and open a task to see its instructions, expected output, resources and notes. Checking a task marks it complete. Uncheck it to undo. Add your own tasks as needed. Personal tasks count toward progress. Practice exercises have their own count. Drafts and application entries save as you edit or submit the relevant form. The tracker does not contact recruiters.

## Moving between devices

Progress starts in the current browser. Use **Sync devices** to choose a transfer method.

- **Copy progress link** takes a snapshot of completed built-in tasks and practice activities. Open it on the second device and accept the import. Anyone with the link can read those checkmarks. It does not transfer unchecks, notes, applications, custom tasks or drafts.
- **Export file** includes all tracker entries. Keep the file private. Import merges changes using the latest timestamp per entry.
- **GitHub sync** is optional for the repository owner. Create a short-lived fine-grained GitHub token scoped only to the private data repository named in the dialog, with Contents read and write permission. Enter it in the app on each device. Keep the token out of code, links, task notes and chat. It stays in memory until disconnect or page reload. This permission covers all files in the selected repository.

The tracker writes only to `appsec-progress-v1.json`. It checks that the repository is private first. The notes app uses a separate file and storage key. While connected, sync runs after edits, on window focus and about once per minute while visible. Wait for the saved status before closing the page. The newer device timestamp wins for the same entry, including an entire job entry. Avoid simultaneous changes to the same item and keep device clocks accurate. Previous versions can remain in Git history. Keep independent backups.

## Run your own copy

Serve the repository root using `python3 -m http.server 8000 --bind 127.0.0.1`. Open [the local tracker](http://127.0.0.1:8000/roadmap/). No build step or package installation is needed. Before enabling cloud sync on a fork, change the repository path, identity check and setup text in `app.js` to use your own initialized private repository.

The static lesson content and resource links are in `plan.js`. Preserve existing task IDs when updating the syllabus so saved entries continue to match.
