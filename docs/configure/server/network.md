---
title: Network
order: 5
---

**IMAGE: the Settings -> Server -> Network page with the network interface settings and the connection rules table**

This section sets up the network for Gizmo Server:

- network interface settings;
- work behind a reverse proxy;
- connection rules.

## Network interface settings

**Network interface settings** are the Gizmo Server settings that define how the server and Gizmo Manager can be reached over the network.

These settings are available:

- access protocol and ports;
- host name;
- PFX certificate.

The **Behind reverse proxy** switch is in a separate block below.

> [!NOTE]
>
> If Gizmo Server runs in a managed container, the **Network interface settings** block is hidden.

### Access protocol and ports

Gizmo Server and Gizmo Manager can be reached over http, https or both. The protocol is chosen with radio buttons -- **Http**, **Https** or **Http & Https**. Only the port fields for the selected protocol are shown: **Http port** and/or **Https port**.

By default, **Http & Https** is selected and the port fields are empty -- the server uses ports 80 and 443.

Client PCs (Gizmo Client) connect to the server in one of three ways:

- **Socket (TCP)** -- port 44966, it is not set in Gizmo Manager. PCs that found the server through **Auto discovery** connect this way;
- **WebSocket** (ws) -- the http port;
- **WebSocket (secure)** (wss) -- the https port.

Whichever way is used, client PCs also need the http or https port: registration, password recovery and achievements in the shell work through it.

The address, port and connection type of a particular PC can be seen only on that PC, in maintenance mode -- see step 3 of [How to minimize, disable or remove the shell](./../../tutorials/client-shell/remove-shell.md).

> [!WARNING]
>
> The server reads the protocol and ports only at startup. Restart Gizmo Server after changing them.

If the selected port is already taken by another program, the server still starts: it writes an error to the log and listens on a random port. If Gizmo Manager cannot be opened at the usual address after a restart, check the server log and free the port.

> [!WARNING]
>
> If Gizmo Server runs in Docker, inside the container it always listens on ports 8080 (http) and 8081 (https). The ports and the host name on this page do not change the container configuration -- they only tell clients at which address and ports the server is published. Leave a port empty if the container port is published unchanged (the fields show 8080 and 8081 as hints). With **Http & Https** selected, clients connect over https, so the https port must be published; if only the http port is published, select **Http**.

### Host name

**Host name** is the domain name at which your server can be reached on the network.

The field is required. In a new database it is set to "gizmo.local". This name is answered by an mDNS responder built into Gizmo Server (UDP port 5353), so it works only on the local network segment and without a DNS server. The responder answers only to the name gizmo.local: if you set another name, add it to your DNS (see below).

> [!WARNING]
>
> If Gizmo Server runs in Docker, the mDNS responder does not start, so the server cannot be reached at gizmo.local. Set the IP address or the domain name at which the container is published.

> [!WARNING]
>
> The host name must be set for remote view and remote control to work.

Allowed values:

- the local IP address of the server;
- the local domain name of the server;
- the public IP address of the server;
- the public domain name of the server.

#### Local IP address of the server

**Local IP address of the server** is the address of the computer where Gizmo Server is installed.

Local addresses usually belong to one of these networks (the field does not check this):

- 10\.0.0.0/8
- 192\.168.0.0/16
- 172\.16.0.0/12

With the local address, you can reach the server only inside your local network.

#### Local domain name of the server

**Local domain name of the server** is a domain name for the local IP address of Gizmo Server, set up in advance on your DNS server -- usually your local router does this.

> [!CAUTION]
>
> If you set a local domain name for the server, the devices with Gizmo Client and the devices that open Gizmo Manager on the local network must use your DNS server as their DNS server -- the one where you mapped the domain name to the IP address (usually the IP address of your router).

> [!WARNING]
>
> A common problem: Gizmo Client or the browser cannot reach the server by the default name gizmo.local. This name is resolved over mDNS, not through a DNS server, so it fails when mDNS requests do not reach the server:
>
> - the PC is in another subnet or VLAN, or connected via VPN;
> - a firewall blocks UDP port 5353;
> - mDNS is turned off on the PC;
> - Gizmo Server runs in Docker.
>
> In this case, set up the connection by IP address or by a domain name added to your DNS.

#### Public IP address of the server

**Public IP address of the server** is the public IP address at which your Gizmo Server can be reached.

If Gizmo Server is installed locally, its public IP address is the public (external) address of your router. In this case, set up port forwarding to Gizmo Server on the router in advance -- see [Port forwarding -- what it is and why you need it](./../../articles/port-forwarding.md). If the router has a private (non-public) IP address and port forwarding is not possible, connect to the server via VPN -- see [How to connect to the server via VPN](./../../tutorials/operations/vpn-access.md).

If Gizmo Server is installed on an external VPS or a cloud provider's server, its public IP address is the address at which it can be reached from the internet.

#### Public domain name of the server

**Public domain name of the server** is a domain name bought in advance and mapped to the public IP address of the server in your domain registrar's control panel.

### PFX Certificate

**PFX Certificate** is an SSL certificate in PFX format, needed for https. The block is shown only when **Https** or **Http & Https** is selected. The badge next to the title shows the certificate type -- self-signed or your own. If no certificate is set, the server generates a self-signed one at startup.

Here you can install your own SSL certificate.

To choose and upload a certificate, click <cmd text="Browse" />. If the PFX file is password-protected, Gizmo Manager reports a loading error and offers to enter the password in the **Set Password** dialog. Then click <cmd text="Save" />: only then does the certificate reach the server.

To go back to the self-signed certificate, click <cmd text="Clear" />, then <cmd text="Save" />, and restart Gizmo Server. The <cmd text="Clear" /> button appears after a certificate is uploaded.

> [!WARNING]
>
> Gizmo Server must be restarted to apply a new certificate.

## Behind reverse proxy

**Behind reverse proxy** is a switch in a separate block. Turn it on when network access to the Gizmo server goes through a third-party proxy, such as nginx. Off by default. When it is on, the server trusts the X-Forwarded-Proto, X-Forwarded-Host and X-Forwarded-For headers from the proxy, so that the addresses it generates (for example, for remote view) use the scheme and host the client actually used.

> [!WARNING]
>
> Turn this switch on only if the server is always behind a trusted proxy: the server trusts these headers from any caller. The setting is applied after Gizmo Server is restarted.

## Connection rules

This block is at the bottom of the page. It is a table with two columns -- **Feature** and **Enable** -- that lists features you turn on with a switch. All of them are off by default.

- **Registered only** -- only hosts registered in the system can connect.

  > [!WARNING]
  >
  > Important: when this option is on, the server automatically rejects the connection of a new computer with the client installed. To register the client, [add it manually](./../../usage/gizmo-manager/stations/computers/computer-card.md) or turn the option off for a while. A computer that was deleted earlier (with the same MAC address) is still restored when it connects, and its host group is reset.
- **Auto discovery** -- the server broadcasts its address on the club network every 3 seconds, so client PCs find it without a manually set server address. The PC remembers the address it found. If a server address is already saved -- found earlier or set manually -- the client connects to it without auto discovery and does not look for another one. The server reads this setting at startup -- restart Gizmo Server after changing it. The row is shown only when the server is installed directly on the computer, not in a container.
- **Restore host name** -- when on, Gizmo changes the device name in Windows to the value of the **Host Name** field in the computer card in Gizmo Manager. When off, the server does the opposite: on each connection, it saves the current Windows name of the PC to the **Host Name** field.
