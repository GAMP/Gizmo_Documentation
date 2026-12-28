---
title: Wake-on-LAN -- how turning PCs on over the network works
order: 5.5
searchPhrases:
  - Wake-on-LAN
  - WOL
  - turn on PC remotely
  - magic packet
---

Gizmo can turn on club PCs that are off without anyone walking up to them -- with the **Wake-on-LAN** (WOL) technology. This article explains how it works, why Gizmo Companion is involved, and what to check if PCs don't turn on.

For step-by-step setup, see [How to turn PCs on, restart and shut them down remotely](./../tutorials/hosts-operations/power-management.md).

## How it works

A PC that is off can't receive commands from Gizmo: Gizmo Client is not running on it. But if Wake-on-LAN is turned on, the PC's network adapter keeps listening to the network even when the PC is off. When a special **magic packet** with the adapter's MAC address arrives, the adapter turns the PC on.

The magic packet is sent as a **broadcast** -- to all devices of the local network at once. Routers don't pass broadcast packets to other networks, so the packet reaches only the PCs that are in the same local network (subnet) as the sender.

## When Gizmo sends the packet

-  The operator selects PCs that are off on the [Map](./../usage/gizmo-manager/map/_index.md) or in the host list and chooses **Turn on**.

-  The operator logs a guest in on a PC that is off (Gizmo Client on it isn't connected to the server). Gizmo creates the session in the paused state and sends the PC a wake-up packet at the same time.

-  An external system calls the `POST /api/v3/hosts/{id}/on` method of Gizmo API.

## Who sends the packet: the server and Gizmo Companion

Every time, the packet is sent from two places at once:

1. **Gizmo Server** sends it itself -- through each of its active wired network adapters.
2. **Each connected Gizmo Companion** gets the command from the server and sends the same packet through its own wired network adapters.

**IMAGE: diagram -- Gizmo Server and Gizmo Companion send the magic packet to the club's local network, the PC turns on**

This is why Companion helps when the server itself can't reach the club PCs with a broadcast:

-  **Gizmo Server runs in Docker.** With standard Docker networking, the container is in its own virtual network, and broadcast packets from it don't reach the club's local network.

-  **Gizmo Server is in another network** -- in the cloud, in a different subnet or office, or connected through a VPN.

-  **The server has no wired adapter in the club network** -- for example, it is connected only over Wi-Fi.

In these cases, you need [Gizmo Companion](./../about/overview/gizmo-companion/_index.md) on a PC that stays on and is connected by cable to the same network as the club PCs. Usually the Companion on the point-of-sale PC is enough. If it isn't installed yet, see [Gizmo Companion](./../instalation/gizmo-companion.md) and [Companion](./../configure/server/companions/_index.md). If the club PCs are in several subnets, you need one connected Companion in each of them.

> [!NOTE]
>
> Gizmo doesn't report whether the PC actually turned on: the magic packet has no reply. Check the result on the map -- the PC is shown as online after Gizmo Client connects to the server.

> [!NOTE]
>
> Wake-on-LAN is used only for computers. Consoles and other endpoints are turned on with power-on scripts on the server, and this requires the **Turn on endpoints** permission -- see [How to turn consoles on and off with smart relays and sockets](./../tutorials/hosts-operations/power-scripts.md).

## What the PC needs

-  **Wake-on-LAN is turned on in BIOS/UEFI** and in the network adapter properties in Windows. In Windows 10 and 11 with fast startup on, the PC may not wake up from a normal shutdown -- see the [Microsoft article](https://learn.microsoft.com/en-us/troubleshoot/windows-client/setup-upgrade-and-drivers/wake-on-lan-feature).

-  **The PC is connected by cable.** Wake-on-LAN over Wi-Fi usually doesn't work.

-  **The correct MAC address is in the computer card.** When a new PC with Gizmo Client connects to the server, Gizmo adds it with the MAC address reported by the client. If the PC has several network adapters or the adapter was replaced, check that the address belongs to the wired adapter. The address is written in the `XX-XX-XX-XX-XX-XX` format. See [Computer card](./../usage/gizmo-manager/stations/computers/computer-card.md).

## If PCs don't turn on

1. Check that the PC turns on over the network at all: from another PC in the same network, send a magic packet with any WOL utility. If the PC doesn't turn on, the problem is in BIOS/UEFI, the adapter settings or the cable, not in Gizmo.
2. Compare the MAC address in the computer card with the address of the PC's wired adapter (`ipconfig /all` on the PC).
3. If the server is in Docker, in the cloud or in another subnet, check that at least one Gizmo Companion in the club network is connected to the server.

See also: [FAQ -- How do I turn on a PC over the network?](./../faq.md)
