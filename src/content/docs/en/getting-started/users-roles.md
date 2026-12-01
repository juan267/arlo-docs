---
title: Users and permissions
description: Invite your team, pick their role, adjust permissions per module, prices, AI and farms, and archive users.
---

Each user has one role in the organization. The role sets starting permissions, which you then adjust per person. Only owners and admins can invite and edit users.

![Organization users with their email, role and farm access](../../../../assets/images/getting-started/users-en.webp)

## Invite a user

1. Go to **Settings → Users** and click **Add User**.
2. Fill **First Name**, **Last Name** and **Email**.
3. Pick the **Role**.
4. Under **Permissions Management**, tick the permissions for each module.
5. Under **Farm access**, tick the farms they can open.
6. Click **Send Invitation**.

The person gets an email, sets a password or clicks **Accept Invitation**, and lands on their first farm.

The invitation expires after 7 days. Under **Pending Invitations**, use **Resend invitation** (the old link stops working) or **Cancel invitation**.

## Roles

| Role | Starting permissions |
|---|---|
| Owner | Everything, on every farm. The only role that assigns owners, archives users and closes sessions. |
| Administrator | Everything, on every farm. Invites and edits users, except the permissions of owners and admins. |
| Employee | Read, write and reports on Field Tasks, Supplies, Harvest and Post-Harvest; read and write on Machinery; read on Sanitation. No Dashboard, AI Chat or prices. |
| Monitor | Read, write and reports on Sanitation. |
| Sales Operator | Everything on Statements; read on Custom Forms. |

Some Spanish screens say «Propietario» instead of «Dueño»: it's the same Owner role.

## Adjust permissions

![Editing a user with their role and the permission checkboxes per module](../../../../assets/images/getting-started/user-permissions-en.webp)

Owners and admins have full access and don't use the checkboxes. For other roles:

- **Read**, **Write**, **Delete** and **View Reports** per module.
- **Dashboard**: without it, the person lands on **Lots**.
- **AI Chat** ("Can use the AI assistant"): turns on the [Assistant](/en/assistant/overview/), [WhatsApp](/en/assistant/whatsapp/) and [Connected AI apps](/en/assistant/connected-ai-apps/). The farm's plan must also include chat.
- **See Prices**: shows money amounts in every module.
- **Manage Prices**: needed for price tasks, such as confirming client settlements.

To change them, in **Settings → Users** click edit on the row, adjust, and click **Update Profile**. Changing the role resets the checkboxes to that role's defaults.

:::note
The AI sees what the person sees: without **See Prices**, the Assistant shows them no money either.
:::

## Archive a user

Owners only, and never themselves. In **Settings → Users**, click delete on the row. Their records are kept.

## Close sessions

Owners only. On the user's edit page, the **Sessions** card lists device, IP and sign-in time.

- **Close Session** signs out that device.
- **Close All Sessions** signs out every device, voids pending magic links and disconnects their Connected AI apps.

## FAQ

**Can a person have different roles per farm?** No. They have one role in the organization; limit their farms with **Farm access**.

## Related

- [Add and switch farms](/en/getting-started/add-farm/)
- [AI assistant](/en/assistant/overview/)
- [Mobile app and search](/en/getting-started/mobile-and-search/)
