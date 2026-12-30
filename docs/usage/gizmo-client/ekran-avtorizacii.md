---
title: Authorization screen
order: 2
---

The authorization screen appears on a free PC when a guest touches the mouse or keyboard. Here the guest logs in to their account, signs up or recovers a password.

**IMAGE: Gizmo Client authorization screen -- login form on the right, background, language and version at the bottom**

The screen has two parts:

-  **login form** -- on the right: login, links to sign-up and password recovery, the QR code for login;
-  **background** -- the image from the **Login screen background** field of the skin profile. The background shows the club logo, the PC number, a reservation warning, the language switcher, the server connection icon and the Gizmo Client version.

If the PC stays idle for 30 seconds, the login form hides and anything typed in it is cleared -- the screensaver turns on, see [Screensaver and lock screens](./zastavka/_index.md).

> [!NOTE]
>
> There is no guest login without an account on this screen. A guest session is started by the operator from Gizmo Manager.

## Login

The form is titled **Log in**. To log in:

1. Choose the login method: **Username** or **Phone number**.
2. For a username login, fill in **Username**. For a phone login, select the **Country** and enter the **Phone number**.
3. Enter the **Password**. The eye icon in the field shows the typed password.
4. Click <cmd text="Continue"/> or press Enter.

If the login fails, a message with the reason appears above the form, for example: "Invalid credentials", "Insufficient balance", "Your account is disabled", "Already logged in", "Login is not allowed at this time due to age restrictions."

The login form can be hidden: turn off **User login** in the skin profile (the **Login page** block). This is useful, for example, if only the operator seats guests in the club.

At the bottom of the login form there is a keyboard layout switcher so the guest can type the username and password in the right layout.

## QR code login

If **Show host QR code** is on in the skin profile, a **Log in with QR code** block with this PC's QR code appears below the login form. The guest scans it with the club's mobile app and logs in without typing a password.

You can replace the block's title and caption with your own text -- the **QR Code Title** and **QR Code Description** fields of the skin profile. If the fields are empty, the standard text is shown.

## The PC is reserved

When the reservation on this PC is close, the screen shows the warning "This computer is reserved starting {time}." and the login form gets a **Reservation code** field. The warning appears when the notification time set in the reservation settings is reached, and changes when the login block time is reached:

-  before the block time -- "If you log in now, your session will end automatically when the reservation begins.", or, if **Keep running sessions when a reservation starts** is on, "Staff may ask you to move when the reservation begins.";
-  after the block time -- "Only the reservation owner, or guests with the reservation code, can log in now."

The reservation owner and the users already added to the reservation log in without the code. Other guests enter the reservation code along with the username and password: with the right code they log in and are added to the reservation.

Once the reservation has started, unused time paid as part of the reservation counts for logging in to this PC, even if the guest's balance has no other time.

If the reservation is canceled, the warning and the **Reservation code** field disappear, usually within a few seconds and at most in about a minute. While the PC has no connection to the server, they stay on the screen; after the connection is restored, the client checks the reservation again.

How to create a reservation and how many minutes before it starts to block login for other guests -- see [How to create a reservation](./../../tutorials/booking/create-booking.md).

## Sign-up

If **Client Registration** is on in the shell settings, the link **Not a member? Sign up now** is shown above the login form. Sign-up goes like this:

1. If the club has user agreements, each agreement opens in a separate **Privacy Policy and Terms of Use** window with the agreement name. The guest reads it, ticks "I have read and agree to the Privacy Policy and Terms of Use." and clicks <cmd text="Continue"/>. If the guest does not accept a required agreement, the shell returns to the login form.
2. If **Registration Verification** is on, the **Choose a registration method** screen opens with the available verification methods -- by email, by phone or through an external service. The guest picks a method, enters their email or phone number, clicks <cmd text="Send code"/> and enters the code they received. Some methods ask the guest to confirm a request on their phone, make a call or scan a QR code instead of a code. If a method fails, the guest can choose another one. If verification is on but no method is available, the guest does not see the sign-up link.
3. On the **Sign up** screen the guest fills in **Username**, **Password** and **Confirm your password**. The hint next to the password shows the password policy requirements. The form also asks for the fields marked as required in the default user group: first name, last name, date of birth, gender, phone, email, country, address, city, postal code. Address fields are shown on a separate second step.
4. The guest clicks <cmd text="Sign up"/>. After a successful sign-up the shell returns to the login form, where the guest logs in with the new username and password.

The **Already a member? Sign In** link returns to the login form at any step.

Sign-up, verification and the password policy are set in [Shell](./../../configure/client/shell.md), the **User Registration** and **Password protection** blocks. Required fields are set in the [user group card](./../gizmo-manager/users/user-groups/user-group-card.md).

## Password recovery

If **Password Recovery** is on in the shell settings, the **Forgot your password?** link is shown under the password field. Recovery goes like this:

1. On the **Forgot password** screen the guest chooses how to identify the account: **Username**, **Email address** or **Phone number**.
2. Enters the value and clicks <cmd text="Continue"/>.
3. If several methods are available for the account, the guest picks one on the **Choose a recovery method** screen.
4. Enters the verification code (<cmd text="Confirm"/>, and <cmd text="Re-send"/> if needed) or confirms the request another way -- on the phone, by a call or with a QR code.
5. On the screen with the text "Great! Now come up with a new password and you're all set." enters a **New password**, repeats it and clicks <cmd text="Continue"/>. The shell returns to the login form.

> [!WARNING]
>
> Sign-up with verification and password recovery only work if message sending is set up in the club: for email -- [SMTP Settings](./../../configure/server/communication-methods.md) and the **System SMTP** integration, for phone -- an SMS or Telegram integration, see [Adding an integration](./../../configure/server/plugins/add-new-plugin.md). The method must also be added in [Verification methods](./../../configure/client/verification-methods/_index.md). If you added an integration, restart Gizmo Server, and after all the changes restart Gizmo Client.

## What can happen right after login

After the guest clicks <cmd text="Continue"/>, the shell may show one or more windows before the main interface opens, in this order:

-  **Confirm reservation** -- if a reservation on this PC is close (its notification time has been reached). See [Reservation](./obschiy-interfeys/_index.md#reservation).
-  **User agreement** -- the guest ticks "I have read and agree to the Privacy Policy and Terms of Use." and clicks <cmd text="Continue"/>. If the guest does not accept a required agreement, the shell ends their session. An agreement with the **Always Show** rule appears at every login. Details -- [User agreement](./../../tutorials/client-shell/user-agreement.md).
-  **Change password** -- if the account needs a new password.
-  **Profile completion** -- if fields required for the group are empty in the account.
-  **Change username** -- if the username is shorter than 3 characters. The window can be postponed with <cmd text="Later"/>, but it appears again at the next login.

## Interface language

At the bottom of the screen there is the shell language switcher. The default language is set by the **Client Language** parameter in [Shell](./../../configure/client/shell.md).

Next to the switcher are the server connection icon and the Gizmo Client version number. The icon shows whether there is a connection to Gizmo Server. If there is none, see [Client PC connection issues](./../../tutorials/client-shell/client-connection-troubleshooting.md).

## Related pages

-  [Skin profile card](./../../configure/client/skins/skin-profile.md) -- background, logo, QR code, PC number.
-  [Shell](./../../configure/client/shell.md) -- sign-up, password recovery, password policy.
-  [Screensaver and lock screens](./zastavka/_index.md) -- what is shown instead of the login screen when the PC is idle.
