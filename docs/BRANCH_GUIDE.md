# Git Branch Guide for Adeeb

## Overview

This is a training project with two branches:
- **Your branch** (e.g., `adeeb` or `adeeb-branch`) - This is where you'll work on your tasks
- **Main/master branch** (e.g., `main` or `master`) - Contains the incremental commits from the instructor that represent your tasks

## Basic Branch Commands

### View All Available Branches

To see all branches in the repository:
```bash
git branch
```
This shows local branches. The current branch is marked with `*`.

To see all branches (including remote):
```bash
git branch -a
```

### Switch to Your Branch

To switch to your branch:
```bash
git checkout adeeb
```
Or if using newer Git versions:
```bash
git switch adeeb
```

**Note:** Replace `adeeb` with your actual branch name if it's different.

### Check Which Branch You're On

To see the current branch:
```bash
git branch
```
Look for the `*` symbol next to your current branch.

Or use:
```bash
git status
```
The first line will show: "On branch [branch-name]"

## Workflow: Getting New Tasks

Each commit/push from the instructor represents a task for you. Here's how to get the latest updates:

### Step 1: Make sure you're on your branch
```bash
git checkout adeeb
```

### Step 2: Fetch latest changes from remote
```bash
git fetch origin
```

### Step 3: Pull latest changes from the main/master branch
```bash
# First, see what's on the main branch
git checkout main
git pull origin main

# Then switch back to your branch
git checkout adeeb

# Merge the changes from main into your branch
git merge main
```

**Alternative approach (rebase instead of merge):**
```bash
git checkout adeeb
git pull origin main --rebase
```

## Daily Workflow

### Starting Your Work Session

1. **Check current branch:**
   ```bash
   git status
   ```

2. **Switch to your branch (if not already on it):**
   ```bash
   git checkout adeeb
   ```

3. **Get latest updates:**
   ```bash
   git pull origin main
   ```

### Before Making Changes

Always ensure you're on your branch:
```bash
git checkout adeeb
git status
```

### After Completing a Task

1. **Stage your changes:**
   ```bash
   git add .
   ```

2. **Commit your changes:**
   ```bash
   git commit -m "Description of what you did"
   ```

3. **Push to your branch:**
   ```bash
   git push origin adeeb
   ```

## Common Issues and Solutions

### "You are not currently on a branch"
If you see this error, switch to a branch:
```bash
git checkout adeeb
```

### "Your branch is behind"
If your branch is behind the remote:
```bash
git pull origin adeeb
```

### "Please commit your changes or stash them"
You have uncommitted changes. Either:
- **Commit them:**
  ```bash
  git add .
  git commit -m "Your message"
  ```

- **Or stash them temporarily:**
  ```bash
  git stash
  # Do your branch switch
  git stash pop  # To get your changes back
  ```

### Wrong Branch? Switch Immediately!

If you realize you're on the wrong branch:
```bash
git checkout adeeb
```
(Assuming you don't have uncommitted changes)

## Quick Reference

| Action | Command |
|--------|---------|
| See all branches | `git branch` |
| Switch to your branch | `git checkout adeeb` |
| Check current branch | `git status` |
| Get latest from main | `git checkout main` then `git pull` |
| Update your branch with main | `git checkout adeeb` then `git merge main` |
| Push your work | `git push origin adeeb` |

## Important Notes

1. **Always work on your branch** - Never commit directly to `main` or `master`
2. **Pull before you push** - Get the latest changes before pushing your work
3. **Check your branch** - Use `git status` regularly to confirm you're on the right branch
4. **Ask if unsure** - If you're confused about which branch to use, ask!

## Need Help?

If you encounter any issues:
- Check `git status` to see your current state
- Check `git branch` to see available branches
- Make sure you're on your branch before making changes
- Save your work before switching branches (commit or stash)

---

**Remember:** Each new commit on the main branch is a new task for you. Follow the workflow above to get the latest task and work on it in your branch!
