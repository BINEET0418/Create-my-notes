# AppSec Path

[Open the roadmap](https://bineet0418.github.io/Create-my-notes/roadmap/) · [Practice](https://bineet0418.github.io/Create-my-notes/roadmap/#practice) · [Career kit](https://bineet0418.github.io/Create-my-notes/roadmap/#career) · [Applications](https://bineet0418.github.io/Create-my-notes/roadmap/#jobs)

The daily course takes a Java engineer from a new Spring Boot service to an independent design review. Work locally with fictional people and records. Keep employer code, customer information, credentials and internal diagrams out of this project.

## Study schedule

Each of 24 weeks includes five practical lessons totaling six hours, a 45-minute review and a 30-minute career action. The 168 days total 174 hours. The durations are estimates. Split longer sessions to fit your work schedule.

| Weeks | Focus | Evidence to keep |
| --- | --- | --- |
| 1–2 | Scope Team Notes and model its risks | Request diagram, permission matrix and five verification requirements |
| 3–4 | Authentication and ownership | Sign-in walkthrough and positive and negative MockMvc tests |
| 5–6 | Data handling and investigation | Contract tests, safe errors and an incident timeline |
| 7–8 | CI and feature review | Passing workflow, read-only sharing review and a revocation test |
| 9–10 | Browser security and OAuth | Browser policy, sign-in sequence and claim validation tests |
| 11–12 | Identity lifecycle and data access | Recovery design, isolation tests and cache policy |
| 13–14 | Attachments and business logic | Partner event contract, concurrency tests and retry rules |
| 15–16 | API cost and service identity | Resource limits, worker permissions and a rotation rehearsal |
| 17–18 | Release integrity and code review | Deployment spec, review comment and verified resolution |
| 19–20 | Response and independent capstone | Evidence-based incident review, owner-only archive and release memo |
| 21–22 | Portfolio and profile | Pinned project, case study, résumé and interview stories |
| 23–24 | Application and interview practice | Application log, second design assessment and a 30-day plan |

## Using the tracker

[Daily plan](https://bineet0418.github.io/Create-my-notes/roadmap/#daily) starts at the first unfinished day. Use **Course outline** to see all 24 outcomes or use a direct link such as [day 57](https://bineet0418.github.io/Create-my-notes/roadmap/#day-57). Read the lesson, follow the study links for that specific topic, do the exercise and record evidence. Answer the question before revealing the model answer. **Mark complete** saves your checkmark. **Next day** lets you move at your own pace. **Undo completion** reopens the lesson.

The **Tasks** tab retains the original 12 modules. Their 60 assignments use the same notes and completion records as the first five days of weeks 1–8 and 21–24. Personal tasks count in Tasks only. Optional CTF activities have a separate count. **Career kit** holds editable drafts and **Jobs** stores your applications. No posts, messages or applications are sent.

On day 139, score design, policy, tests, release judgment and communication from 0 to 2. Repeat on day 167 using a fresh scenario. Aim for at least 8/10 with no gaps, seek independent review and revisit weaknesses. This is a practice benchmark. Completing the plan does not certify proficiency.

## Moving between devices

Progress starts in the current browser. Use **Sync devices** to choose a transfer method.

- **Copy progress link** takes a snapshot of completed built-in tasks and practice activities. Open it on the second device and accept the import. Anyone with the link can read those checkmarks. It does not transfer unchecks, notes, applications, custom tasks or drafts.
- **Export file** includes all tracker entries. Keep the file private. Import merges changes using the latest timestamp per entry.
- **GitHub sync** is optional for the repository owner. Create a short-lived fine-grained GitHub token scoped only to the private data repository named in the dialog, with Contents read and write permission. Enter it in the app on each device. Keep the token out of code, links, task notes and chat. It stays in memory until disconnect or page reload. This permission covers all files in the selected repository.

The tracker writes only to `appsec-progress-v1.json`. It checks that the repository is private first. The notes app uses a separate file and storage key. While connected, sync runs after edits, on window focus and about once per minute while visible. Wait for the saved status before closing the page. The newer device timestamp wins for the same entry, including an entire job entry. Avoid simultaneous changes to the same item and keep device clocks accurate. Previous versions can remain in Git history. Keep independent backups.

## Run your own copy

Serve the repository root using `python3 -m http.server 8000 --bind 127.0.0.1`. Open [the local tracker](http://127.0.0.1:8000/roadmap/). No build step or package installation is needed. Before enabling cloud sync on a fork, change the repository path, identity check and setup text in `app.js` to use your own initialized private repository.

The core assignments live in `plan.js`, advanced weeks in `advanced.js`, lessons and reviews in `lessons.js`, and the daily interface in `daily.js`. Preserve existing task IDs when updating the syllabus so saved entries continue to match.
