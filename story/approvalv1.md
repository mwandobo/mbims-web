# Approvals

How approvals work in the system, and how to add them to a page.

## 1. Concepts

| Term | What it is |
|---|---|
| **System Approval** | An approval type mapped to a backend service. Defined by the system, not by users. |
| **User Approval** | Created by a user. Every User Approval must select one System Approval. It contains one or more levels. |
| **Approval Level** | A step inside a User Approval. Each level has exactly one role, and a role can have many users. |

```
System Approval  <--  User Approval  -->  Level 1 (Role) -> Users
                                     -->  Level 2 (Role) -> Users
                                     -->  Level N (Role) -> Users
```

This setup keeps approvals flexible: the system defines *what* can be approved, and users define *who* approves it and in *what order*.

## 2. Using approvals in a CRUD page

All approval logic lives in one hook: `useApprovalsAndButtonsHook`.
It is the single entry point. A page calls it, passes the inputs below, and nothing else is needed.

```tsx
const {approvalsAndButtonsWrapper} = useApprovalsAndButtonsHook({
    data,
    entityId: id,
    redirectUrl: `resource-request/${id}`,
    onAfterApprove: fetchData,
});
```

Then render it where the approval UI should appear:

```tsx
{approvalsAndButtonsWrapper({buttonBody: <SubmitButton />})}
```

### Inputs

| Input | Description |
|---|---|
| `data` | The single item from the backend that needs approval. See section 3. |
| `entityId` | The ID of the item being approved. |
| `redirectUrl` | Where the user is sent after approval (appended to `NEXT_PUBLIC_HOME_BASE_URL`). |
| `onAfterApprove` | Callback run after an approval or rejection succeeds. Usually the page's data refresh function. |

## 3. What `data` must contain

The backend adds these fields to the item. The hook reads them; the page does not need to.

| Field | Purpose |
|---|---|
| `hasApprovalMode` | `true` if this item uses approvals. If `false`, the hook only renders `buttonBody`. |
| `approvalStatus` | `PENDING`, `APPROVED`, or `REJECTED`. |
| `shouldApprove` | `true` if the current user is an approver for this item. |
| `isMyLevelApproved` | `true` if the current user's level has already approved. |
| `currentLevelId` | The level the current user acts on. Sent with each approval. |
| `hasApprovedStarted` | `true` once any level has acted. After that, levels can no longer be changed. |
| `entityName` | Entity type name, used by the approval trail and backend. |
| `createdById` | The creator, sent as `entityCreatorId`. |
| `items` | Optional extra payload sent as `extraData1`. |
| `approvers` | List of `{position, users[]}` shown in "List Approvers". |

## 4. What the user sees

| Situation | Shown |
|---|---|
| `hasApprovalMode` is false | Only `buttonBody` |
| No `approvalStatus` yet | Approve / Disapprove buttons |
| `PENDING`, user cannot approve | "Waiting For Approval" |
| `PENDING`, user can approve, not yet approved | "Waiting For Your Approval" + Approve / Disapprove |
| `PENDING`, user already approved | "Approved" + "Waiting For Further Approval" |
| `APPROVED` | "Approved" + `buttonBody` |
| `REJECTED` | "Disapproved" |

Every status also shows the **Approval Trail** and, when `approvers` is provided, a **List Approvers** panel.

## 5. Approve / Disapprove flow

1. The user clicks **Approve** or **Disapprove**.
2. A modal asks for a required **remark**.
3. The hook sends a `POST` to `approval-actions` with:
   `action` (`APPROVED` / `REJECTED`), `entityId`, `entityName`, `description` (the remark), `approvalLevelId`, `entityCreatorId`, `extraData1`, `redirectUrl`.
4. On success, a confirmation is shown and `onAfterApprove` runs to refresh the page.

## 6. Changing approval levels

While `hasApprovedStarted` is `false`, the approvers panel shows a **Change Approval Levels** button. Once any level has acted, the button is hidden so the chain cannot change mid-approval.

## 7. Adding approvals to a new module (checklist)

1. Make sure a System Approval exists for the module's backend service.
2. A user creates a User Approval for it and adds levels with roles.
3. The backend returns the fields in section 3 on the item.
4. In the page: call the hook with `data`, `entityId`, `redirectUrl`, `onAfterApprove`.
5. Render `approvalsAndButtonsWrapper({buttonBody})`.