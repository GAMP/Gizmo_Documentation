---
title: Shell
order: 1
---

**IMAGE: Settings -> Client -> Shell page with the General, User Session, User Registration and other blocks**

In this section you set up the Gizmo Client shell:

-  general settings;

-  user session;

-  user registration;

-  password recovery;

-  mobile app;

-  confirmation code length and characters;

-  miscellaneous;

-  app settings;

-  refill grace period;

-  password protection.

> [!NOTE]
> 
> The language, registration, password recovery and password policy take effect after Gizmo Client restarts. The other settings reach Gizmo Client the next time the PC connects to the server or a guest logs in.

## General

The **General** block holds the key settings of the Gizmo Client shell:

-  client language;

-  logout action;

-  client data path;

-  manager password;

-  power saving.

### Client language

**Client language** -- the language of the Gizmo Client shell. The default is English (en-US).

### Logout action

**Logout action** -- the action performed after the user session ends.

Options:

-  **No Action**;

-  **Reboot** -- the default;

-  **Close Programs**;

-  **Turn Off**;

-  **Log Off**;

-  **Stand By**;

-  **Admin Mode**.

### Client data path

**Client data path** -- the path where Gizmo Client metadata is stored on the computer with Gizmo Client installed.

The default value is `%PROGRAMDATA%\NETProjects\Gizmo Client\`.

### Manager password

**Manager password** -- the password that you enter in a special hidden Gizmo Client window to enter maintenance mode. In this mode you can:

-  minimize the Gizmo Client shell;

-  deactivate Gizmo Client;

-  uninstall Gizmo Client;

-  change the server connection settings.

> [!TIP]
> 
> For more about Gizmo Client maintenance mode, see [How to minimize, disable or remove the shell](./../../tutorials/client-shell/remove-shell.md).

If you have not set your own password, the field shows the "Default Password" hint and the password `password` is used (case-insensitive) -- change it right away. When your own password is set, the field also looks empty, but the hint is different -- "Custom Password". Saving with an empty field does not reset the password.

### Power saving

**Power saving** -- the option that controls what the computer with Gizmo Client does when nobody is logged in. The timer starts when the user logs out and resets when a user logs in. Off by default.

When this option is on, you can set the power saving parameters:

-  option;

-  after [minutes].

**After [Minutes]** -- the time in minutes without a logged-in user after which the selected action runs. The minimum value is 1.

**Option** -- the action that runs when the set time is up. Options:

-  **Shut Down**;

-  **Sleep**.

## User session

The **User session** block holds the settings that control Gizmo Client behavior during an active client session.

Options:

-  automatic relogin of members;

-  automatic relogin of guests;

-  terminate pending sessions;

-  logout disconnected clients;

-  timeout.

**Automatic relogin members** -- when a computer reconnects to Gizmo Server with nobody logged in on it, while a member (a registered user, not a guest) still has a pending session there, for example after an unexpected restart, the member is logged in again automatically and the session continues.

**Automatic relogin guests** -- the same for guest accounts.

If the matching option is off, such a pending session is ended. If the user stayed logged in on the computer while the connection was lost, the session continues by itself with either value of the option.

**Terminate pending sessions** -- automatically ends the client session in Gizmo Server and Gizmo Manager when the connection between Gizmo Server and Gizmo Client is lost.

**Logout disconnected clients** -- automatically ends the client session in Gizmo Client when the connection between Gizmo Server and Gizmo Client is lost.

**Timeout [Seconds]** -- shown only when at least one of the two options above is on. If the network connection between Gizmo Server and Gizmo Client is lost, this is how long to wait (in seconds) before the client session is ended: in Gizmo Client (when **Logout disconnected clients** is on) and in Gizmo Server and Gizmo Manager (when **Terminate pending sessions** is on).

The default value is 180 seconds. On a new database **Terminate pending sessions** and **Logout disconnected clients** are both on.

## User registration

The **User registration** block sets where clients can sign up on their own:

-  **Client registration** -- the registration screen in Gizmo Client;

-  **Web portal registration** -- the registration screen on the web portal;

-  **Mobile app registration** -- registration in the mobile app;

-  **Registration verification** -- shown only when **Client registration** or **Web portal registration** is on. When on, a client who signs up must confirm their email or phone with a code. When off, registration completes without verification. On in a new database. For the guest to see the sign-up link, add at least one method in [Verification methods](./verification-methods/_index.md), the **Registration** list, or turn the verification off, and then restart Gizmo Client.

Which verification channels (email, SMS, Telegram and so on) are offered and in what order is set only in [Verification methods](./verification-methods/_index.md).

> [!WARNING]
> 
> Remember to set up message delivery for the channels you use: for email -- [SMTP settings](./../server/communication-methods.md) and the **System SMTP** integration, for phone -- an SMS or Telegram integration, see [Adding an integration](./../server/plugins/add-new-plugin.md).

## Password recovery

The **Password recovery** block turns on password recovery for clients:

-  **Client password recovery** -- the Gizmo Client login screen offers a password recovery screen;

-  **Mobile app password recovery** -- password recovery in the mobile app.

The recovery channels and their order are also set in [Verification methods](./verification-methods/_index.md).

## Mobile app

The **Mobile app** block holds the **Logo** of your club for the mobile app. The logo is shown on the start, login, registration and password recovery screens of the mobile app.

-  <cmd text="Upload logo"/> -- uploads an image;

-  <cmd text="Change image"/> -- replaces the current logo;

-  <cmd text="Remove"/> -- deletes the logo.

If no logo is set, the field shows **No logo**.

## Confirmation code length and characters

These options set the length and makeup of the confirmation codes that clients receive during registration, password recovery and verification.

**Length** -- from 4 to 6 characters, 6 by default.

**Characters** -- the code makeup:

-  numbers;

-  uppercase letters -- the default;

-  uppercase letters and numbers.

## Miscellaneous

The **Miscellaneous** block holds the system behavior settings of Gizmo Client:

-  automatic client module update;

-  automatic client module downgrade;

-  execute batch files on computers.

**Automatically update client module** -- if a Gizmo Server update requires a Gizmo Client update, it happens automatically when this option is on. On by default.

**Automatically downgrade client module** -- if rolling Gizmo Server back to an older version requires a Gizmo Client downgrade, it happens automatically when this option is on. Off by default.

**Execute batch files on computers** -- when on, Gizmo Server runs scripts from the `batch` folder in the Gizmo Server folder (in Docker -- in the mount folder) for computers. The scripts run **on the server**, not on the client computer:

-  `UserLogin` -- when a user logs in; arguments: host number, slot number, username;

-  `UserLogout` -- when a user logs out; same arguments;

-  `PowerOn` -- when the first session on the host starts; argument: host number;

-  `PowerOff` -- when the last session on the host ends and when the computer is turned off or restarted; argument: host number.

Scripts have the `.bat` extension on Windows and `.sh` on Linux. For endpoint hosts the scripts always run, regardless of this option.

## App settings

The **App settings** block holds the settings for launching apps through Gizmo Client:

-  limit multiple app launches.

**Limit multiple App launches** -- controls whether a client can run several apps at the same time. When this option is on, two or more apps cannot run at the same time. Off by default. Executables with the **Ignore Execution Limit** option are not limited, see [Executable card](./../../usage/gizmo-manager/stations/prilozheniya/kartochka-redaktirovaniya-ispolnyaemogo-fayla/_index.md).

## Refill grace period

**Refill grace period** -- when on, a client with an active session whose time has run out sees a countdown timer with a message to top up the balance or buy time. If the client tops up the balance in the given time, the session continues; if not, they are logged out.

**Time [Minutes]** -- appears when the option above is on and sets the length of the grace period in minutes. The minimum value is 1.

## Password protection

The **Password protection** block sets the requirements that apply when a client creates or changes a password in Gizmo Client:

-  minimum password length;

-  maximum password length;

-  password must contain.

**Minimum password length** -- the minimum number of characters in the password, 4 by default. The minimum value is 1.

**Maximum password length** -- the maximum number of characters in the password, 24 by default. The minimum value is 1.

**Password must contain** -- required character groups (all off by default):

-  lowercase letters;

-  uppercase letters;

-  numbers.

You can turn on several of these requirements at the same time.
