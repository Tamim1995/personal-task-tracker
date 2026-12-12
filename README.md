# Daymark — Personal Task Tracker

A simple single-page task tracker built with Next.js, React, and Tailwind CSS. It supports English, Dari, and Pashto, with local demo sign-in and admin/employee roles.

## Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Default admin account

- Username: `admin`
- Password: `daymark123`

Admins can create accounts, choose their initial role, change roles later, and add tasks. Employees can view the shared task list and mark tasks complete. Accounts, roles, and tasks are saved in the current browser using localStorage; passwords are stored as salted PBKDF2 hashes.

This is a local prototype, not production authentication or authorization. User roles and task data are client-side and can be changed by anyone with browser access. Use a server-side auth/database before deploying for real users.
