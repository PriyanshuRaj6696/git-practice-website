# Git Practice Website

# Git Practice Website

A small, beginner-friendly website project created for practicing **Git and GitHub workflows**.

You do **not** need to focus on building a complex website. The purpose of this repository is to give you a simple project that you can modify while practicing commits, branches, merging, conflict resolution, and undoing changes.

## Project Structure

```text
git-practice-website/
│
├── index.html
├── styles.css
├── script.js
└── README.md
```

### Files

* `index.html` — Main webpage.
* `styles.css` — Styling for the webpage.
* `script.js` — Small JavaScript interaction.
* `README.md` — Project information and instructions.

---

## Your Git Practice

Use this repository to practice the following Git operations:

### 1. Make Your First Commit

Clone or download this repository and create your first commit.

Add a short change to the website and commit it with a meaningful message.

Example:

```bash
git add .
git commit -m "Update homepage"
```

---

### 2. Create a Feature Branch

Create a new branch for a website improvement.

```bash
git checkout -b feature
```

Make a change to the website, commit it, and merge the branch back into `master`.

Your goal is to practice the complete workflow:

```text
master
   │
   └── feature
          │
          └── commit
                 │
                 ▼
              merge
                 │
                 ▼
              master
```

---

### 3. Create a Merge Conflict

Create a branch called:

```text
roguechef
```

Modify the **same part of the website** on both `master` and `roguechef`.

Commit the changes separately and then try to merge `roguechef` into `master`.

Git should report a merge conflict.

Resolve the conflict manually and complete the merge.

> **Tip:** Don't be afraid of the conflict. Creating and resolving conflicts is one of the main purposes of this exercise.

---

### 4. Practice Undoing a Change

Make a visible change to the website, such as adding an announcement or banner.

Commit the change.

Then undo that change **without deleting the original commit from the Git history**.

Afterwards, inspect the commit history and verify that both the original commit and the undo operation are visible.

---

## Important Git Commands

You may find these commands useful during the exercise:

```bash
git status
git add .
git commit -m "Your message"
git log --oneline
git branch
git checkout master
git checkout -b feature
git merge feature
git merge roguechef
git revert <commit>
```

---

## Goal

By the end of this exercise, you should be comfortable with:

* Creating commits
* Writing meaningful commit messages
* Creating and switching branches
* Merging branches
* Understanding merge conflicts
* Resolving conflicts
* Inspecting Git history
* Reverting a previous commit
* Working with a small project using Git

### Remember

**Git is not only for storing code. It helps you track how a project changes over time and allows multiple versions of work to be developed safely.**
