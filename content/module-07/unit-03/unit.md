---
id: m7-u3
title: CI pipeline
module: 7
position: 3
guidance: half
minutes:
  min: 780
  max: 1200
project: m7-p3
gpis_part: Use one verified gate locally and on every main push
requires:
- wsl
- node
- git
- github
extra_checks:
- debug
- own
---

# A gate that fails at the right step
