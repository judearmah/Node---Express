# Susu Circle

A susu is a savings group where members contribute regularly and take turns receiving the pot. This is Step 6 of the Susu Circle project: groups, members and contributions now live on a server (json-server) instead of the browser, so the React frontend is finished.

## Built with

- [React](https://react.dev) (via [Vite](https://vite.dev)) and [React Router](https://reactrouter.com)
- [Tailwind CSS](https://tailwindcss.com) v4
- [axios](https://axios-http.com) for requests
- [json-server](https://github.com/typicode/json-server) v0.17 as the fake REST API

## Run it

You need two terminals, because the server and the app are separate.

```bash
npm install
```

**Terminal 1: the server** (keep it running)

```bash
npm run server
```

This serves `db.json` at http://localhost:3001 (for example http://localhost:3001/groups).

**Terminal 2: the app**

```bash
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

If the server is not running, the app shows "Could not reach the server" with a **Try again** button. Start the server and press it.

To use a different server address, create a `.env` file with `VITE_API_URL=http://localhost:4000`.

## The data (`db.json`)

| Resource | Fields |
| --- | --- |
| `groups` | `id`, `name`, `amount`, `frequency`, `startDate` |
| `members` | `id`, `groupId`, `name`, `paid` |
| `contributions` | `id`, `groupId`, `memberId`, `memberName`, `amount`, `date` |

Members and contributions point to their group with `groupId`. The app joins them in `App.jsx` so each group carries its own members and contributions. Totals and progress are calculated every time and never stored.

To start again with the sample data, stop the server and restore `db.json` from git (`git checkout db.json`).

## CRUD: what talks to the server

| Action | Request | Where in the app |
| --- | --- | --- |
| **Read** | `GET /groups`, `GET /members`, `GET /contributions` | `useFetch` in `App.jsx` |
| **Create** | `POST /groups` | Create group form |
| **Create** | `POST /members` | Add member box on a group page |
| **Create** | `POST /contributions` | Record a contribution form |
| **Update** | `PATCH /members/:id` with `{ paid }` | Mark paid / Mark pending button. Recording a contribution also marks the member paid |
| **Delete** | `DELETE /members/:id` | The ✕ button on a member |
| **Delete** | `DELETE /groups/:id` (members and contributions of the group are deleted first) | Delete group button |

## Loading, error and saving messages

- **Reading:** a loading message while the lists load, and an error message with **Try again** if they fail (`DataGate`).
- **Writing:** a message at the bottom of the screen says "Saving…", then "Saved", or shows the error with a **Dismiss** button (`RequestStatus`). Buttons are disabled while a request is running, so nothing is sent twice.
- **Server and page stay in step:** the page only changes after the server answered successfully, using what the server returned. A failed save leaves the page and the form as they were. If a delete or a contribution partly succeeds, the lists are reloaded from the server.

## How the code is organised

- `src/api.js`: one axios instance with the `baseURL` and a helper that turns errors into readable messages.
- `src/hooks/useFetch.js`: loads a list with `async`/`await`, tracks `loading` and `error`, cancels the request when the component goes away, and offers `refetch`.
- `src/hooks/useForm.js`: controlled form state. After a valid submit it waits for the save and only resets the form if the save worked.
- `src/utils/validation.js`: plain validation functions for the two forms.

## Project structure

```
db.json
src/
  api.js
  components/
    Header  Navbar  DataGate  RequestStatus  Field
    GroupList  GroupSummaryCard  GroupCard  MemberRow
    RecordContributionForm  ContributionList
  hooks/
    useFetch.js  useForm.js
  pages/
    Home  GroupsPage  CreateGroupPage  GroupPage  NotFound
  utils/
    totals.js  validation.js  dates.js
  App.jsx
  main.jsx
vercel.json
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Home with an at-a-glance summary |
| `/groups` | All groups |
| `/groups/new` | Create group |
| `/groups/:id` | One group: members, record a contribution, contribution history, delete group |
| `*` | Not Found |

## Validation rules

| Field | Rule |
| --- | --- |
| Group name | Required, 2 to 40 characters |
| Amount (both forms) | Required, a valid number, greater than 0 |
| Frequency | Must be weekly or monthly |
| Start date | Required, a real date |
| Member | Required |
| Contribution date | Required, a real date, and not in the future |
