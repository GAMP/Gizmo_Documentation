---
title: Settings
order: 1
searchPhrases:
  - Companion ID
  - Companion token
---

The **Settings** section connects Companion to Gizmo Server: here you set the server address and the Companion ID that the server uses to recognize it.

The section opens with <cmd text="Settings"/> in the left menu of the Companion interface. It is also the start page of the interface.

**IMAGE: the Settings page of Gizmo Companion with the Service settings and Companion blocks**

## Service settings

The block sets the address of Gizmo Server. Companion connects to it at `<Protocol>://<Hostname>:<Port>/api/companion`.

-  **Protocol** -- **HTTP** or **HTTPS**. **HTTP** by default. It must match a protocol that is turned on in the server network settings, see [Network](./../../configure/server/network.md).

-  **Hostname** -- the IP address or domain name of the Gizmo server. A required field. To find out the local IP of the server, see [Network access to Gizmo](./../../tutorials/client-shell/network-access.md).

-  **Port** -- the server port for the selected protocol. 80 by default; the server uses 80 for HTTP and 443 for HTTPS unless they were changed.

## Companion

-  **Port** -- the port of the Companion interface on this PC. 8000 by default. After you change it, the interface opens at the new address, for example `https://localhost:8001`.

-  **ID** -- the token of this Companion from Gizmo Manager. You copy it in the companion card: **Settings -> Server -> Companions**, double-click the companion, the copy icon in the **Token** field. To paste the token, click the paste icon to the left of the field. The value must be in GUID format, otherwise Companion does not save the settings.

> [!WARNING]
>
> Do not change the port if operators use the **Files** tab in Gizmo Manager on this PC: Manager looks for Companion only on port 8000. See [Files](./../gizmo-manager/management/files.md).

## Saving

Click <cmd text="Save"/>. Companion checks the fields and shows an error at the bottom of the form if the port, host name or ID is wrong. After saving, the Companion service restarts and connects to the server with the new settings.

Check the result in Gizmo Manager: in **Settings -> Server -> Companions**, the **Status** column of this companion must say **Connected**. See [Companion](./../../configure/server/companions/_index.md).

> [!NOTE]
>
> Companion does not check the server certificate, so it connects over HTTPS even if the server uses a self-signed certificate.
