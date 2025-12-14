# setup-tailwind-vite

A simple CLI to set up **Tailwind CSS** in a **Vite + React** project.

---

## What it does

- Installs Tailwind CSS
- Configures `vite.config.js`
- Adds Tailwind import to `src/index.css`

---

## Usage

### Safe mode (default)

Use this for **existing projects**.
```bash
npx setup-tailwind-vite
```

✔ Adds Tailwind  
❌ Does not overwrite files

### Clean mode

Use this for **new projects only**.
```bash
npx setup-tailwind-vite --clean
```

✔ Cleans default CSS  
✔ Resets App.jsx  
✔ Removes App.css  
✔ Applies dark background

⚠️ **This mode overwrites files.**

---

## Requirements

- Node.js
- npm
- Vite + React project

