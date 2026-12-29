---
title: WiFi keeps dropping or is very slow
type: troubleshooting
topic: wifi-internet
level: Beginner
date: '2026-12-26'
updated: '2026-12-29'
author: Gavixoo Editorial
image: /images/wifi.svg
imageAlt: Illustration for WiFi keeps dropping or is very slow
excerpt: Sort out signal, interference and driver causes.
featured: false
demo: true
related:
- wifi-connected-no-internet
- secure-your-home-router
faq:
- q: Do I need a mesh system or extender?
  a: Consider one if the signal is weak in parts of a large home after repositioning the router.
---

## 1. Test near the router
If it is stable nearby, the problem is signal strength or interference.

## 2. Improve the signal
- Place the router high, central and in the open.
- Keep it away from microwaves, thick walls and large metal objects.
- Use **5 GHz** or **6 GHz** for speed at short range and **2.4 GHz** for longer reach.

## 3. Update drivers and firmware
Update the computer's Wi-Fi driver and the router's firmware.

## 4. Check power saving
In **Device Manager**, open your wireless adapter's properties. If there is a **Power Management** tab, try unticking the option that lets the computer turn off the device.

## 5. Get a Wi-Fi report
In Command Prompt as administrator, run `netsh wlan show wlanreport`. It prints the path of a report listing recent disconnections.

## Still failing?
Test with a network cable. If the cable also drops, contact your internet provider.
