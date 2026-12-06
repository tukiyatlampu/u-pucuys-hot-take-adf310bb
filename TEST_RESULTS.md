# Test results

Local run, 2026-12-06 (Node v24.22.1), zero errors:

```text
$ MAKEFUN_OUTPUT_DIR=/tmp/hot-take/out1 node main.ts
Wrote 97 characters to /tmp/hot-take/out1/entry.txt
$ MAKEFUN_OUTPUT_DIR=/tmp/hot-take/out2 node main.ts
Wrote 97 characters to /tmp/hot-take/out2/entry.txt
$ cmp /tmp/hot-take/out1/entry.txt /tmp/hot-take/out2/entry.txt
BYTE-IDENTICAL
$ stat -c '%a %s' /tmp/hot-take/out1/entry.txt
644 97
$ cat /tmp/hot-take/out1/entry.txt
An AI coding agent that never challenges a Jira ticket is a compiler for your manager's mistakes.
```

Checks verified:

- Two runs byte-identical (deterministic), mode 0644, 97 bytes.
- Gate: 97 characters is inside 1–199; single line; not whitespace-only.
- Brief: exactly one sentence, no hedging words (validated in code;
  the program throws before writing if any check fails).
