---
title: Plugins and Integrations
order: 4
---

**IMAGE: the Settings -> Server -> Plugins and Integrations page with the Plugins and Integrations blocks**

This section shows the connected third-party plugins and integrations.

**Plugins** are add-ons for Gizmo that third-party developers create based on the open documentation.

**Integrations** are connections to third-party services.

## Plugins

The first block is a table of the plugins found on the server. The server looks for plugins in the `plugins` folder: each plugin is in its own subfolder, with one DLL file -- see [Plugin location](./../../../for-developers/sozdanie-plaginov/raspolozhenie-plaginov.md).

-  **File name** -- the name of the plugin DLL file.

-  **Enable** -- a switch that turns the plugin on or off.

-  **Module scope** -- where the plugin is loaded: **Client**, **Manager** and/or **Server**. Select at least one; you can select several.

Click <cmd text="Save"/> to save the changes or <cmd text="Cancel"/> to discard them. After saving, restart Gizmo Server: it reads the list of enabled plugins at startup.

## Integrations

The second block is a table of the added integrations. How to add and set them up is described in [Adding an integration](./add-new-plugin.md).

> [!NOTE]
> 
> For more on developing and connecting plugins, see the **For Developers** section, group [Plugins creation](./../../../for-developers/sozdanie-plaginov/_index.md).
