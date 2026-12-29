---
title: What happens when an application is launched
order: 6.5
---

An app in Gizmo can have several executables, and each executable can have any number of deployment profiles, personal user files (PUF), licenses and tasks. When a guest clicks an executable in Gizmo Client, Gizmo prepares it in a strict order. Knowing this order makes it easier to see at which step something goes wrong.

All the tabs of an executable are described in [Executable card](./../usage/gizmo-manager/stations/prilozheniya/kartochka-redaktirovaniya-ispolnyaemogo-fayla/_index.md).

## Launch order

1. **Pre Deploy** -- the tasks assigned to this event run.
2. **Deployments** -- Gizmo checks whether there is enough disk space, frees it up if needed, and deploys the profiles in the order they are listed in the executable. How space is freed up is described in [Deployment -- how it works and FAQ](./deployment-faq.md#how-gizmo-frees-up-space-before-deployment).
3. **Personal files** -- the guest's PUF are restored on the PC in the order set in the executable.
4. **License reservation** -- Gizmo reserves club accounts for the guest from the license profiles in the set order.
5. **Pre License Management** -- the tasks assigned to this event run.
6. **License installation** -- the reserved accounts are installed into the game launchers.
7. **Pre Launch** -- the tasks assigned to this event run.
8. **Launch** -- the executable starts.

After the app closes, the tasks assigned to the **Post Termination** event run.

## Auto Launch

If **Auto Launch** is on for the executable, all the steps run one after another and the executable starts right away.

If **Auto Launch** is off, the first click runs only steps 1--5: preparation and account reservation. Steps 6--8 run after the guest clicks the executable again. On the second click the **Pre Deploy** and **Pre License Management** tasks are not run again.

In Gizmo Client the guest can switch this behaviour with the **Auto-launch** checkbox on the launch button. Its initial value is taken from the **Auto Launch** option of the executable.

## What you need to know

- **Clicking again stops the preparation.** If the guest clicks the executable while the preparation is running, Gizmo Client asks for confirmation (**Abort launch**). After the guest confirms, the preparation stops. On the next click it starts over from step 1.
- **A reserved account is released after 60 seconds.** If the executable does not start within 60 seconds after a club account is reserved (step 4), the account is released. Gizmo assigns another free account or tells the guest that there are no free licenses. This way a guest cannot hold on to a club account without playing.

## Where to set it up

- Deployments -- [How to set up automatic game updates](./../tutorials/client-shell/game-auto-update.md).
- Personal files -- [How to keep guests' game progress between sessions](./../tutorials/client-shell/personal-files.md).
- Licenses -- [How to set up club accounts in game launchers](./../tutorials/client-shell/club-licenses.md).
- Tasks -- [Useful task scripts](./useful-task-scripts.md).
