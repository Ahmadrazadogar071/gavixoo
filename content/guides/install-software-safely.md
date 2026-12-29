---
title: How to install software safely on Windows
type: tutorial
topic: software-installation
level: Beginner
date: '2026-12-10'
updated: '2026-12-29'
author: Gavixoo Editorial
image: /images/software.svg
imageAlt: Illustration for How to install software safely on Windows
excerpt: Use official sources, read installer screens and keep programs updated.
featured: true
demo: true
related:
- software-will-not-install
faq:
- q: Are portable apps safer?
  a: Not automatically. The source matters more than the packaging.
---

Most unwanted programs arrive because of a rushed click. These habits prevent that.

## Get it from the right place
- Use the developer's own website, the Microsoft Store or a trusted package manager.
- Be careful with adverts above search results that imitate download pages.

## Check before you run it
1. Right-click the file and open **Properties**.
2. Look for a **Digital Signatures** tab and check the publisher name. Some genuine free tools are unsigned, so treat this as one clue.
3. Scan the file with your security software.

## Read the installer
Choose **Custom** where offered and untick bundled extras. Cancel if the installer asks you to switch off your antivirus.

## Use winget (optional)
Windows Package Manager can install and update programs from Command Prompt:

```
winget search firefox
winget upgrade
```

## Troubleshooting tips
If something unwanted appears, remove it under **Settings > Apps > Installed apps** (Windows 11) or **Apps & features** (Windows 10), then run a security scan.
