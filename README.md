# Student Records Manager

**Group 8** · Repository: `student-records-crud`

Team motto: Update with care, ship with pride.
Team motto: When bugs appear, we persevere


## Project Description

Student Records Manager is a small CRUD web application. It lets users add, view, search, edit and delete student records without reloading the page. The frontend (HTML, CSS, JavaScript) calls PHP endpoints through `fetch()`, and the PHP backend talks to a MySQL/MariaDB database through PDO and returns JSON.

Each student has: **ID, full name, course, year level, and date created.**
   git add README.md
This project is also a laboratory activity: *Team Code Collaboration with Git & GitHub in VS Code*.

## Project Objectives

1. Configure Git and connect VS Code to GitHub.
2. Clone a shared repository and work on a personal feature branch.
3. Stage, commit and push changes with clear commit messages.
4. Open, review and merge Pull Requests.
5. Keep a branch up to date with `main` and resolve merge conflicts.
6. Build a working CRUD app as a team using agreed frontend and backend contracts.

## Technologies Used

- HTML, CSS, JavaScript (no frameworks)
- PHP 8 with PDO
- MySQL / MariaDB
- Docker (Apache, PHP 8, MySQL/MariaDB, phpMyAdmin)
- Git, GitHub, Visual Studio Code

## Group Members and Responsibilities

> This is our group's **proposed** assignment. Names are editable. The sixth member's separate styling role is our own proposed adjustment to the original five-member task division and has **not** been approved by the instructor.

| # | Member | Role / Feature | Branch | Files owned |
|---|--------|----------------|--------|-------------|
| 1 | Nathaniel E. Gana | Team Leader / Repo setup / Database / Documentation | `feature/setup-docs` | `index.html`, `config/db.php`, `database/*.sql`, `js/api.js`, `README.md` |
| 2 | Mikaela Denisse J. Del Rosario | CREATE | `feature/create` | `api/create.php`, `js/create.js` |
| 3 | John Isidore S. Granada | READ | `feature/read` | `api/read.php`, `js/read.js` |
| 4 | Rhyvac Lawrence B. Hassan | UPDATE | `feature/update` | `api/update.php`, `js/update.js` |
| 5 | Crystller B. Ortiz | DELETE | `feature/delete` | `api/delete.php`, `js/delete.js` |
| 6 | Cyrus Ken D. Orillenedo | Frontend UI / CSS styling | `feature/ui-styling` | `css/style.css`, `js/open-modal.js` |

**Reviewer assignments** (from the professor's table): Member 1 reviews Member 5, Member 2 reviews Member 3, Member 3 reviews Member 4, Member 4 reviews Member 2, Member 5 reviews Member 1. Who reviews Member 6's PR is still to be decided by the group.

## Folder Structure

```
student-records-crud/
│
├── index.html
├── README.md
│
├── database/
│   ├── database.sql
│   └── seed.sql
│
├── config/
│   └── db.php
│
├── api/
│   ├── create.php
│   ├── read.php
│   ├── update.php
│   └── delete.php
│
├── js/
│   ├── api.js
│   ├── create.js
│   ├── read.js
│   ├── update.js
│   └── delete.js
│
└── css/
    └── style.css
```

## Prerequisites

- [ ] Git (check with `git --version`)
- [ ] Visual Studio Code
- [ ] A GitHub account
- [ ] Docker (Apache, PHP 8, MySQL/MariaDB, phpMyAdmin)
- [ ] VS Code extensions: **PHP Intelephense** and **GitHub Pull Requests**
- [ ] Your GitHub username sent to the Team Leader (and the collaborator invitation accepted)

## Installing and Preparing Git

1. Install Git, then confirm it works:
   ```
   git --version
   ```
2. Set your identity (use the same email as your GitHub account):
   ```
   git config --global user.name "Your Name"
   git config --global user.email "you@example.com"
   git config --global init.defaultBranch main
   ```
3. In VS Code, click the **Accounts** icon (bottom-left) → **Sign in with GitHub** and approve in the browser.

## Setting Up the Docker Environment

This follows the professor's lab instructions.

1. Install Docker and start it.
2. The project must be inside the Docker web folder: `C:\docker-php83\src`.
3. According to the professor's instructions, the default Docker MySQL login is username `root` and password `rootpassword`. The provided `config/db.php` currently uses an empty password. When configuring your local environment, update the password in `config/db.php` if necessary. Any local password changes must not be committed to GitHub.
4. The app runs at `http://localhost:8083/student-records-crud/`.

## Cloning the Repository

1. In VS Code press `Ctrl+Shift+P` → **Git: Clone**.
2. Paste the repository's HTTPS URL (GitHub → green **Code** button).
3. Choose `C:\docker-php83\src` as the location and click **Open**.

Or in the terminal:
```
cd C:\docker-php83\src
git clone <repository-url>
```

Check it worked:
```
git remote -v
git log --oneline
```

## Importing the Database (phpMyAdmin)

1. Start Docker and open phpMyAdmin (from your Docker setup).
2. Click **Import**, choose `database/database.sql`, then click **Import** / **Go**.
3. You should now see the `student_records` database with an empty `students` table.

If `database.sql` changes later, the Team Leader will announce it and everyone re-imports it.

## Importing Sample Data (Optional)

1. In phpMyAdmin, select `student_records`.
2. Click **Import**, choose `database/seed.sql`, then **Import**.
3. This adds 5 fictional students for testing. Import it only once, or you will get duplicate rows.

## Running the Application

1. Make sure Docker is running and the database is imported.
2. Open **http://localhost:8083/student-records-crud/**
3. You should see the title, the form and an empty table.
4. Test the connection: open `http://localhost:8083/student-records-crud/api/create.php`. It should show a blank page or JSON, **not** "Database connection failed".

> Note: the page only becomes fully functional after every member's feature has been merged. Until then, some features are still TODO placeholders.

## API Contracts

## Current Development Status

All features have been merged into `main` through reviewed Pull Requests. The app passes the final testing checklist below, and release `v1.0.0` is published.

| Member | Feature | Files | Status |
|---|---|---|---|
| Gana | Project Setup / Database / Documentation | README.md, database/seed.sql | Merged |
| Del Rosario | CREATE | api/create.php, js/create.js | Merged |
| Granada | READ | api/read.php, js/read.js | Merged |
| Hassan | UPDATE | api/update.php, js/update.js | Merged |
| Ortiz | DELETE | api/delete.php, js/delete.js | Merged |
| Orillenedo | Frontend UI / Styling | css/style.css, js/open-modal.js | Merged |

Each member worked on their assigned files using their own Git branch. All changes were submitted through a Pull Request for review before merging into the main branch.


All endpoints accept and return JSON. Every response includes `success` (`true` or `false`). Error responses also include `message`.

| Feature | Endpoint | Method | Owner | Request | Success | Errors |
|---------|----------|--------|-------|---------|---------|--------|
| CREATE | `api/create.php` | POST | Member 2 | `{name, course, year_level}` | `201 {success, id}` | 400 if a field is blank or year is not 1–5 |
| READ | `api/read.php` | GET | Member 3 | optional `?search=text` | `200 {success, data: [students]}`, sorted by name | 500 on database error |
| UPDATE | `api/update.php` | PUT | Member 4 | `{id, name, course, year_level}` | `200 {success}` | 400 invalid input, 404 id not found |
| DELETE | `api/delete.php` | DELETE | Member 5 | `{id}` | `200 {success}` | 404 id not found |

### Rules for every PHP file

1. Reject other HTTP methods with `respond(['success' => false, 'message' => 'Method not allowed'], 405);`
2. Validate on the server even if JavaScript already validated (use `trim()`, check year is 1–5).
3. Use **prepared statements only**. Never join user input into an SQL string.
4. Always respond with JSON that includes `success`.

### Shared helpers (from `config/db.php`)

- `$pdo` – the PDO connection
- `respond($data, $status)` – sends JSON and stops
- `getJsonInput()` – reads the JSON body sent by `fetch()`

### Frontend contract (do not rename these)

| File | Owner | Functions |
|------|-------|-----------|
| `js/api.js` | Member 1 | `apiRequest(endpoint, method, data)` (provided) |
| `js/create.js` | Member 2 | `addStudent(student)`, `resetForm()`, form submit listener. If `#student-id` has a value, call `updateStudent(id, data)` instead. Show the server's message if `success` is false. |
| `js/read.js` | Member 3 | `let students = []`, `renderTable(search)`, search listener. Use `textContent`, not `innerHTML`. Show "No records yet" when empty. Call `renderTable()` on page load. Edit button calls `startEdit(id)`, Delete button calls `deleteStudent(id)`. |
| `js/update.js` | Member 4 | `startEdit(id)`, `updateStudent(id, data)`, cancel listener |
| `js/delete.js` | Member 5 | `deleteStudent(id)` – uses `confirm("Delete this student?")` |
| `css/style.css` | Member 6 | Clean layout: centered page, styled form, striped table, red Delete button |

Quick test of an endpoint from the browser console (F12) while on the app page:
```js
apiRequest("create.php", "POST", { name: "Ana Santos", course: "BSIT", year_level: 2 }).then(console.log);
```

## Git and GitHub Workflow

### Team rules

1. **Nobody pushes directly to `main`.** All changes go through a Pull Request.
2. Every PR needs at least one approval from the assigned reviewer.
3. Pull the latest `main` before each work session.
4. Commit small and often, with clear messages.
5. Database structure changes go into `database/database.sql` through a PR, and the leader announces it so everyone re-imports.

### Why not push directly to `main`?

`main` is the team's stable, shared version. If everyone pushed to it directly, we could overwrite each other's work, break the app for everybody, and nobody would review the code first. Branches and Pull Requests keep our work separate until it has been reviewed and approved.

### Branch per member

| Member | Branch |
|--------|--------|
| Gana | `feature/setup-docs` |
| Del Rosario | `feature/create` |
| Granada | `feature/read` |
| Hassan | `feature/update` |
| Ortiz | `feature/delete` |
| Orillenedo | `feature/ui-styling` |

### 1. Create your personal branch

```
git checkout main
git pull origin main
git checkout -b feature/your-branch-name
```

(In VS Code: click the branch name in the bottom-left → **Create new branch**.)

### 2. Commit your changes

Each member should make **at least 3 meaningful commits**.

```
git status
git add .
git commit -m "feat: add create.php with prepared INSERT"
```

Message prefixes: `feat:` new feature · `fix:` bug fix · `docs:` documentation · `style:` formatting or CSS · `chore:` setup or maintenance.

### 3. Push your branch

First time:
```
git push -u origin feature/your-branch-name
```
After that, **Sync Changes** in VS Code (or `git push`) is enough.

### 4. Create a Pull Request

1. On GitHub, click **Compare & pull request** on your branch.
2. Base: `main`, compare: your branch.
3. Give it a clear title, e.g. `Create: add student form and validation`.
4. In the description write what you built, how to test it, and add a screenshot.
5. Add your assigned reviewer under **Reviewers**, then click **Create pull request**.

### 5. Review another member's Pull Request

1. Open the PR → **Files changed** tab.
2. Leave at least 2 line comments: one question or suggestion, and one thing done well.
3. Optional: test locally with `git fetch` then `git checkout feature/their-branch`.
4. Click **Review changes** → **Approve** or **Request changes**.

If changes are requested, the author fixes them on the same branch, commits, pushes, replies to each comment and marks it Resolved.

### 6. Merge order (Team Leader merges)

Setup/docs (Member 1) → Create (Member 2) → Read (Member 3) → Update (Member 4) → Delete (Member 5). Styling (Member 6) can be merged at any time the team agrees.

After every merge, update your own branch:
```
git checkout main
git pull origin main
git checkout feature/your-branch-name
git merge main
```

## Final Testing Checklist

- [ ] Create: add 3 students; a blank name or year 6 is rejected by the form and by `create.php`
- [ ] Read: all records appear; searching "BSIT" filters correctly; an empty table shows "No records yet"
- [ ] Update: edit a student; button says "Update Student"; Cancel restores the form; updating a deleted id returns 404
- [ ] Delete: asks for confirmation and removes the row
- [ ] Persistence: records remain after refresh and match phpMyAdmin
- [ ] Safety: `<b>Test</b>` shows as plain text; `O'Brien` saves without an SQL error