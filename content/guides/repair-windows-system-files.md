---
title: Repair Windows errors with DISM and SFC
type: troubleshooting
topic: computer-errors
level: Advanced
date: '2026-12-24'
updated: '2026-12-29'
author: Gavixoo Editorial
image: /images/error.svg
imageAlt: Illustration for Repair Windows errors with DISM and SFC
excerpt: Use Windows' built-in tools to repair damaged system files.
featured: false
demo: true
related:
- slow-computer
- windows-10-end-of-support
faq:
- q: Will this delete my files?
  a: These two commands repair Windows components and are not designed to remove personal files. A backup is still wise.
---

> **Advanced guide.** These commands are built into Windows. Back up important files first.

Use this when Windows features fail, updates keep erroring or programs report missing system files.

## 1. Restart and update
Restart, then install everything offered in **Windows Update**.

## 2. Open an administrator terminal
Search for **Command Prompt**, then choose **Run as administrator**.

## 3. Repair the component store

```
DISM /Online /Cleanup-Image /RestoreHealth
```

This can take a while and needs an internet connection in most cases.

## 4. Scan system files

```
sfc /scannow
```

Restart when it finishes.

## Read the result
| Message | What to do |
| --- | --- |
| No integrity violations | System files are fine; look elsewhere |
| Found and repaired | Restart and test |
| Found but unable to fix | Restart and run both again, then check `C:\Windows\Logs\CBS\CBS.log` |

## Blue screen errors
Write down the **stop code**, undo recent driver or hardware changes and check Windows Update. Repeated blue screens can indicate failing hardware.
