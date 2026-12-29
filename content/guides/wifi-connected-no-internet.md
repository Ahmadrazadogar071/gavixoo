---
title: WiFi connected but no internet
type: troubleshooting
topic: wifi-internet
level: Beginner
date: '2026-12-27'
updated: '2026-12-29'
author: Gavixoo Editorial
image: /images/wifi.svg
imageAlt: Illustration for WiFi connected but no internet
excerpt: Work from the quickest checks to a network reset.
featured: false
demo: true
related:
- wifi-keeps-dropping
- ip-dns-dhcp-explained
faq:
- q: Why does it say 'No internet, secured'?
  a: The link to the router is encrypted and working, but no route to the internet was confirmed.
- q: Is this a work computer?
  a: Ask your IT team before resetting network settings.
---

Your device has joined the Wi-Fi network but pages will not load. Go in order and test after each step.

## 1. Check whether it is only your device
Try another device on the same network. If it also fails, restart the router and modem and check your provider's service status.

## 2. Restart and reconnect
1. Restart the computer.
2. Open **Settings > Network & internet > Wi-Fi > Manage known networks**.
3. Select your network, choose **Forget**, then join it again.

## 3. Reset the network stack (Windows)
Open **Command Prompt as administrator** and run these one at a time:

```
netsh winsock reset
netsh int ip reset
ipconfig /release
ipconfig /renew
ipconfig /flushdns
```

Then restart. If you use a manually set IP address, note it first.

## 4. Update the network adapter driver
Open **Device Manager > Network adapters**, or get the driver from your PC maker's support site.

## 5. Last resort: Network reset
On Windows 11 go to **Settings > Network & internet > Advanced network settings > Network reset**. It removes network adapters and settings, so you will need your Wi-Fi password and may need to set up VPN software again.

Microsoft's own page: [Fix Wi-Fi connection issues in Windows](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows).
