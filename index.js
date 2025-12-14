#!/usr/bin/env node

import { execSync } from "child_process";
import fs from "fs";
import path from "path";

const cwd = process.cwd();
const args = process.argv.slice(2);
const isClean = args.includes("--clean");

function exitWithError(message) {
  console.error(`❌ ${message}`);
  process.exit(1);
}

console.log("Setting up Tailwind CSS for Vite + React");
console.log(`Mode: ${isClean ? "Clean starter (destructive)" : "Safe (existing project)"}\n`);

// --------------------
// Basic validation
// --------------------
if (!fs.existsSync(path.join(cwd, "package.json"))) {
  exitWithError("package.json not found. Run this inside a Vite project.");
}

if (!fs.existsSync(path.join(cwd, "vite.config.js"))) {
  exitWithError("vite.config.js not found. This does not look like a Vite project.");
}

// --------------------
// Install dependencies
// --------------------
console.log("Installing Tailwind dependencies...");
execSync("npm install tailwindcss @tailwindcss/vite", { stdio: "inherit" });

// --------------------
// vite.config.js
// --------------------
const viteConfigPath = path.join(cwd, "vite.config.js");
let viteConfig = fs.readFileSync(viteConfigPath, "utf-8");

if (!viteConfig.includes("@tailwindcss/vite")) {
  viteConfig = viteConfig.replace(
    "import react from '@vitejs/plugin-react'",
    "import react from '@vitejs/plugin-react'\nimport tailwindcss from '@tailwindcss/vite'"
  );
}

if (!viteConfig.includes("tailwindcss()")) {
  viteConfig = viteConfig.replace(
    "plugins: [react()]",
    "plugins: [react(), tailwindcss()]"
  );
}

fs.writeFileSync(viteConfigPath, viteConfig);
console.log("Updated vite.config.js");

// --------------------
// index.css
// --------------------
const indexCssPath = path.join(cwd, "src/index.css");

if (!fs.existsSync(indexCssPath)) {
  exitWithError("src/index.css not found.");
}

const tailwindImport = '@import "tailwindcss";\n';

if (isClean) {
  fs.writeFileSync(indexCssPath, tailwindImport);
  console.log("Cleaned src/index.css");
} else {
  const existingCss = fs.readFileSync(indexCssPath, "utf-8");
  if (!existingCss.includes("tailwindcss")) {
    fs.writeFileSync(indexCssPath, `${tailwindImport}\n${existingCss}`);
    console.log("Added Tailwind import to index.css");
  } else {
    console.log("Tailwind already present in index.css");
  }
}

// --------------------
// App.jsx
// --------------------
const appPath = path.join(cwd, "src/App.jsx");

if (!fs.existsSync(appPath)) {
  exitWithError("src/App.jsx not found.");
}

if (isClean) {
  fs.writeFileSync(
    appPath,
    `import React from 'react'

const App = () => {
  return (
    <>
    </>
  )
}

export default App
`
  );
  console.log("Reset App.jsx");
} else {
  console.log("Skipped App.jsx reset");
}

// --------------------
// App.css
// --------------------
const appCssPath = path.join(cwd, "src/App.css");

if (isClean && fs.existsSync(appCssPath)) {
  fs.unlinkSync(appCssPath);
  console.log("Removed App.css");
}

// --------------------
// index.html
// --------------------
const indexHtmlPath = path.join(cwd, "index.html");

if (!fs.existsSync(indexHtmlPath)) {
  exitWithError("index.html not found.");
}

let html = fs.readFileSync(indexHtmlPath, "utf-8");

if (isClean && !html.includes("background-color")) {
  html = html.replace(
    "<body>",
    '<body style="background-color: #252525;color: #eee;">'
  );
  fs.writeFileSync(indexHtmlPath, html);
  console.log("Applied dark background");
} else {
  console.log("Skipped index.html changes");
}

console.log("\nDone. Start the dev server with: npm run dev\n");
