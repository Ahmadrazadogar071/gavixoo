---
title: 'Advanced: reserve a fixed IP address with DHCP'
type: guide
topic: router-configuration
level: Advanced
date: '2026-12-15'
updated: '2026-12-29'
author: Gavixoo Editorial
image: /images/router.svg
imageAlt: 'Illustration for Advanced: reserve a fixed IP address with DHCP'
excerpt: Give a printer, NAS or recorder the same local address every time.
featured: false
demo: true
related:
- ip-dns-dhcp-explained
- secure-your-home-router
faq:
- q: Can I reserve an address outside the DHCP pool?
  a: It depends on the router. Follow the rule shown on its reservation page.
---

> **Advanced guide.** A wrong setting can disconnect devices. Note your current settings before changing anything.

A **DHCP reservation** tells the router to hand the same IP address to one device. It is usually safer than typing a static address into the device, because the router keeps track of it.

## Find the device's MAC address
On Windows run `ipconfig /all` and read **Physical Address** for the adapter in use. For other devices, look on the label or in the router's client list.

## Create the reservation
1. Sign in to your router.
2. Open the **LAN**, **DHCP** or **Address reservation** page.
3. Add the MAC address and the IP address you want.
4. Save, then restart the device.

## Verify it
Run `ping` followed by the reserved address. Some devices block ping, so also check the router's client list.

## Troubleshooting tips
- Address conflict: make sure no other device has that address set by hand.
- Phones may use a **private (random) MAC address** per network. Turn that off for your own network if you want the reservation to stick.
