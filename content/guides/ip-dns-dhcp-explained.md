---
title: IP addresses, DNS and DHCP explained
type: guide
topic: networking-basics
level: Beginner
date: '2026-12-18'
updated: '2026-12-29'
author: Gavixoo Editorial
image: /images/network.svg
imageAlt: Illustration for IP addresses, DNS and DHCP explained
excerpt: Three ideas that explain how your devices find each other and the internet.
featured: true
demo: true
related:
- wifi-connected-no-internet
- secure-your-home-router
faq:
- q: What is IPv6?
  a: A newer addressing system with far more addresses. Many networks run IPv4 and IPv6 together.
---

Three services do most of the work when a device goes online.

![Diagram of internet, modem, router and home devices](/images/diagram-network.svg)

## IP address: where a device is
An IP address identifies a device on a network. Home networks use **private** addresses such as `192.168.1.25`. Your router uses a **public** address to talk to the internet.

## DHCP: who hands out addresses
The **Dynamic Host Configuration Protocol** automatically gives each device an address, subnet mask, gateway and DNS server. At home, the router usually does this.

## DNS: turning names into numbers
The **Domain Name System** translates names such as `example.com` into IP addresses.

## Try it yourself
1. Run `ipconfig /all` to see your address, gateway and DNS servers.
2. Run `nslookup example.com` to see DNS answer a question.

## Troubleshooting tips
| What you see | Likely cause |
| --- | --- |
| Address starts with `169.254` | The device got no answer from DHCP |
| `ping 1.1.1.1` works but websites do not load | A DNS problem |
| No default gateway | Not properly connected to the router |
