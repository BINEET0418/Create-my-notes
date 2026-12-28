# CEH Prep

[Daily plan](https://bineet0418.github.io/Create-my-notes/ceh/) · [Syllabus](https://bineet0418.github.io/Create-my-notes/ceh/#syllabus) · [Module quizzes](https://bineet0418.github.io/Create-my-notes/ceh/#quizzes) · [Timed practice](https://bineet0418.github.io/Create-my-notes/ceh/#mocks)

An independent study companion with original practice material. It has no affiliation with EC-Council and contains no recalled certification questions. The lessons emphasize concepts, evidence interpretation and defensive controls. Use authorized training labs separately for hands-on skills.

## Plan

1. Days 1–80 cover 20 core modules in the [training sequence](https://www.eccouncil.org/train-certify/certified-ethical-hacker-ceh/). Use Find a topic to search every day. Each unit contains three lessons with worked examples and a case followed by a five-question quiz. External references are optional. Use the review cards for immediate feedback. Their score is temporary.
2. Days 81–88 cover AI safety, scope, evidence handling, reporting and risk communication for the updated outline.
3. Days 89–90 are for a four-hour mock and a targeted review. The schedule is self-paced. Open an exam at any point if it better suits your date.

## Course notes

**Save all lessons** downloads one self-contained HTML reader with the 90 lessons, reference tables, diagrams and worked answers. It excludes personal notes and scores. Interactive exercises, progress and quizzes stay in the portal. Reading estimates use about 160 words per minute. Practice times are suggested budgets, with four hours reserved for the full mock.

Day 10 offers a traffic-free port-state simulation and a separate optional single-port Nmap demonstration bound to a disposable Python service on IPv4 loopback. Do not serve personal directories. The terminal output is illustrative. Day 18 includes an interactive precision and recall calculator. Higher-risk subjects use concepts, defensive design and fictional evidence.

## Practice formats

The [125-question paper](https://cert.eccouncil.org/wp-content/uploads/2024/04/CEH-Exam-Blueprint-v5.pdf) uses the version 5 module counts. The [2027 outline](https://cert.eccouncil.org/wp-content/uploads/2026/12/Exam-Content-CEH-V6.pdf) specifies a change effective 1 February 2027. Confirm the format with your exam provider. The newer mock follows the 14-domain distribution of 80 MCQs and 18 practical questions. Written case exercises stand in for the practical component here. After submission, award one point per criterion demonstrated in your response. These self-ratings do not predict an official result.

The two mock papers share 60 MCQs. The 110 module quiz items are separate. The study bank contains 255 distinct multiple-choice prompts and 18 cases. Questions and options are shuffled on each new attempt. The latest result for each test replaces its previous result. Retrying missed items updates that result. Unanswered questions score zero. A timed attempt continues while closed and submits on return after expiry.

## Saving and privacy

Checkmarks, study notes and latest submitted results save in this browser. In-progress tests are device-local. A progress link transfers only checked days. Export a private backup for notes and latest submitted results. Optional GitHub sync is for the repository owner and uses a separate file named ceh-progress-v1.json in the private data repository. Connect on each device and reconnect after reload. The sync token stays in memory. The latest timestamp wins per day, note or test result. Private repository history can retain previous versions. Avoid storing sensitive data in answers or notes.

## Development

Serve the parent repository root with a local static server and open /ceh/. This page shares the base CSS in ../roadmap/style.css. No build step is needed. The outlines and exercises are in course.js. Detailed lessons are in notes-1.js through notes-4.js, the reader and offline export in reader.js, questions in bank.js, test behavior in quiz.js, the plan in learn.js and saving in state.js. Keep progress IDs stable when editing. The client-side answer keys are suitable for self-study only.
