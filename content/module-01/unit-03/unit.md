---
extra_checks: [debug, own]
id: m1-u3
title: Processes, signals and ports
module: 1
position: 3
guidance: guided
minutes: { min: 630, max: 930 }
project: m1-p3
gpis_part: What runs when GPIS runs — the dev server, its port, and how to stop it cleanly
requires: [wsl, node]
---

# Unit 1.3 — Processes, signals and ports

**After this unit you can:** see what is running and who started it, stop a program politely,
find which program holds a port, and collect evidence before you change anything.

| Step | File | Time |
| :--- | :--- | :--- |
| 1 Lesson | `lesson.md` | 90 min |
| 2 Guided example | `example.md` | 90 min |
| 3 Quiz | `quiz.json` | 30 min |
| 4 Lab (project 1.3 Processes and ports) | `lab.md` | 240 min |
| 5 Debugging lab | `debugging-lab.md` | 105 min |
| 6 Own build | `own-build.md` | 135 min |
| 7 Review and 8 Mastery check | `review.md` | 105 min |

**Before you start:** units 1.1 and 1.2 are done. `node --version` prints a version, and
`curl --version` works. If `curl` is missing: `sudo apt install curl`.
