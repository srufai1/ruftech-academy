# Text, pipes and small scripts

## 1. One job per command

**In simple words**

Think of three people sorting letters. One opens envelopes, one reads the addresses and one stacks the letters by street. Each hands the result straight to the next person.

**The technical way**

A web server writes one line for every request. A morning can give thousands of lines. You
want one answer: "which requests failed most?" No single command does that. Linux has many
small commands, and each does one job well. You join them.

Every command has three streams:

- **standard input** — what it reads (the keyboard, or another command's output);
- **standard output** — its result;
- **standard error** — its messages for people ("cannot read file").

You connect them with these signs:

| Sign | Meaning | Example |
| :--- | :--- | :--- |
| `\|` | send the output of the left command into the right command | `cat a.log \| wc -l` |
| `>` | write the output into a file (replaces the file) | `sort a.txt > sorted.txt` |
| `>>` | add the output to the end of a file | `echo done >> notes.txt` |
| `2>` | write standard error into a file | `ls nothere 2> errors.txt` |
| `<` | read standard input from a file | `wc -l < a.log` |

A chain of commands joined by `|` is a [pipeline](/glossary#pipeline).

**See it**

```bash
printf "one\ntwo\n" | wc -l
```

**Learn more (free)**

[How a pipe carries data](https://man7.org/linux/man-pages/man7/pipe.7.html#DESCRIPTION) (read · 1833 words · about 10 min)

## 2. Looking inside a file

**In simple words**

Picture a visitor book filled with names. You could read the entire book. To check what happened this morning, start with the last few entries.

**The technical way**

A log is plain text, one event per line. Look before you count.

- `cat file` prints everything. Good for small files.
- `less file` lets you scroll. `q` leaves.
- `head -n 5 file` shows the first 5 lines; `tail -n 5 file` the last 5.
- `wc -l file` counts lines. Read the log before proposing a cause. GPIS uses this order when investigating a fault (AGENTS.md, “Engineering discipline”).

**See it**

```bash
printf "first\nlast\n" | head -n 1
```

**Learn more (free)**

[Reading the first lines](https://man7.org/linux/man-pages/man1/head.1.html#DESCRIPTION) (read · 183 words · about 1 min)

## 3. Choosing lines

**In simple words**

Imagine a tray of receipts. You pull out only those marked “paid”. You keep each whole receipt so you can still see who paid and when.

**The technical way**

`grep PATTERN file` prints the lines that contain the pattern.

- `grep -v` prints the lines that do **not** match.
- `grep -c` prints only the number of matching lines.
- `grep -E` allows patterns such as `4[0-9][0-9]` (any number from 400 to 499).
- `^` means "start of line" and `$` means "end of line": `grep '^41\.' file`.

Put the pattern in single quotes. Without them the shell may change it first. `grep ' 404 '`
with spaces finds the status 404. Without spaces it also finds `14/Dec` and a size of `4040`.

**See it**

```bash
printf "404 /lost\n200 /home\n" | grep "^404 "
```

**Learn more (free)**

[Choosing matching lines](https://man7.org/linux/man-pages/man1/grep.1.html#DESCRIPTION) (read · 82 words · about 1 min)

## 4. Choosing columns

**In simple words**

A school register has one line for each pupil. Put your finger on the third box in each line. Reading down that box gives just the names you need.

**The technical way**

A log line is a list of columns separated by spaces. `cut -d' ' -f1` keeps column 1. `cut`
breaks when two spaces sit together, because it sees an empty column between them.

`awk` is easier. It splits a line on any run of spaces. `$1` is the first column, `$9` the
ninth:

```bash
awk '{print $9, $7}' access.log
```

`awk` can also choose lines by a number: `awk '$9 >= 400'` keeps lines whose ninth column is
400 or more. That is a numeric comparison, not text.

**See it**

```bash
printf "Ama  12\n" | awk '{print $2}'
```

**Learn more (free)**

[Selecting fields with cut](https://man7.org/linux/man-pages/man1/cut.1.html#DESCRIPTION) (read · 263 words · about 2 min)

## 5. Counting and ranking

**In simple words**

At a school vote, pupils drop coloured slips into a box. Put matching colours together before counting each pile. Line the piles up from largest to smallest.

**The technical way**

- `sort` puts lines in order. `sort -n` sorts as numbers. `-r` reverses.
- `uniq -c` counts lines that repeat **next to each other**. So it needs sorted input.
- `sort -k1,1nr -k3,3` sorts by column 1 as a number, biggest first, then by column 3 as text.
  Naming the columns makes the order exact.
- `head -n 5` keeps the first five.

```text
access.log ──grep──▶ failed lines ──awk──▶ "401 /login" ──sort──▶ grouped lines
   (60 lines)          (26 lines)            (26 lines)              (26 lines)
──uniq -c──▶ "9 401 /login" ──sort -k1,1nr──▶ biggest first ──head -n 5──▶ top five
               (6 lines)                         (6 lines)                    (5 lines)
```

**See it**

```bash
printf "red\nblue\nred\n" | sort | uniq -c
```

**Learn more (free)**

[Counting neighbouring duplicates](https://man7.org/linux/man-pages/man1/uniq.1.html#DESCRIPTION) (read · 202 words · about 2 min)

## 6. A script is a saved pipeline

**In simple words**

A cook writes down the order for making soup. Tomorrow someone else can follow that list. Saving the steps helps both cooks make the same dish.

**The technical way**

A **script** is a text file of commands. You write it once and run it again and again.

```bash
#!/usr/bin/env bash
set -euo pipefail
grep ' 404 ' sample.log | awk '{print $1}' | sort | uniq -c
```

- The first line, the **shebang**, says which program runs the file.
- `set -e` stops the script at the first command that fails.
- `set -u` makes a variable that was never set an error, instead of an empty word.
- `set -o pipefail` makes a pipeline fail when any command in it fails, not only the last.

A new file cannot be run until you give its owner execute permission: `chmod u+x who-404.sh`.
Then run it with `./who-404.sh`. The `./` says "the file in this folder".

**See it**

```bash
bash -c 'printf "ready\n"'
```

**Learn more (free)**

[How Bash runs a script](https://man7.org/linux/man-pages/man1/bash.1.html#INVOCATION) (read · 754 words · about 4 min)

## 7. Arguments and quoting

**In simple words**

Think of handing a parcel to someone called Ama Mensah. The two words on the label name one person. Tie the whole name together so it travels as one piece.

**The technical way**

A script should not name its input file inside. The caller gives it. `$1` is the first
argument, `$2` the second, and `$#` is how many arguments there are.

Always write `"$1"` in double quotes. A file named `term 1 access.log` has two spaces. Without
quotes the shell splits it into three words: `term`, `1` and `access.log`. With quotes it stays
one name.

**See it**

```bash
set -- "term 1.log"
printf "%s argument: %s\n" "$#" "$1"
```

**Learn more (free)**

[Shell quoting rules](https://man7.org/linux/man-pages/man1/bash.1.html#QUOTING) (read · 625 words · about 4 min)

## 8. Exit codes

**In simple words**

A ticket gate shows a green light when a ticket works. Another machine can see the light without reading a sentence. The light tells it whether to open the gate.

**The technical way**

Every command ends with a number, its [exit code](/glossary#exit-code). `0` means it worked. Any other number
means it did not. `$?` holds the exit code of the last command.

- `exit 1` ends your script with code 1. Use different codes for different problems, and say
  which in the usage text.
- `cmd1 && cmd2` runs `cmd2` only if `cmd1` worked. `cmd1 || cmd2` runs `cmd2` only if it
  failed.
- Messages for people go to standard error: `echo "usage: report.sh FILE" >&2`. Then a
  pipeline that reads your output never mistakes the message for data.

**See it**

```bash
false
echo "$?"
```

**Learn more (free)**

[Shell exit status](https://man7.org/linux/man-pages/man1/bash.1.html#EXIT_STATUS) (read · 252 words · about 2 min)

## 9. Tests for a script

**In simple words**

Before a school concert, try the microphone with a loud voice, a whisper and silence. A loud voice alone tells you little about the other two. Write down what you expect in each case.

**The technical way**

A script is not done when it works once. Run it with three inputs every time:

1. a **normal** file — the answer you expect;
2. an **empty** file — does it say something sensible, or print nothing?
3. an **awkward** name — spaces in the name, a file that does not exist.

Save the expected output in a file and compare: `./report.sh a.log > got.txt`, then
`diff expected.txt got.txt`. No output from `diff` means they are the same.

**See it**

```bash
printf "ok\n" > expected.txt
printf "ok\n" | diff expected.txt -
```

**Learn more (free)**

[Comparing expected and actual output](https://man7.org/linux/man-pages/man1/diff.1.html#DESCRIPTION) (read · 659 words · about 4 min)

## 10. In GPIS

**In simple words**

A caretaker checks the doors before the school closes. A tick on the sheet means every door passed. A tick beside a broken lock sends the night guard the wrong message.

**The technical way**

Continuous integration (CI) runs checks automatically. A command that reports success after an error can let broken code pass. In your read-only GPIS copy, inspect `package.json`, section `scripts`, to see which commands are available.

**See it**

```bash
bash -c 'exit 2'
echo "$?"
```

**Learn more (free)**

[How GitHub Actions interprets exit codes](https://docs.github.com/en/actions/how-tos/create-and-publish-actions/set-exit-codes#about-exit-codes) (read · 79 words · about 1 min)
