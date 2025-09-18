# SimplyFI React Assignments

Two React single-page apps showcasing user profile cards fetched from `https://jsonplaceholder.typicode.com/users`.

- `user-profiles-basic`: Beginner assignment using Bootstrap
- `user-profiles-advanced`: Advanced assignment using Ant Design

## Quick Start

Open two terminals.it s

### Basic app
```bash
cd user-profiles-basic
npm install
npm start
```
Runs at `http://localhost:3000`.

### Advanced app
```bash
cd user-profiles-advanced
npm install
npm start
```
Runs at the next free port (e.g., `http://localhost:3001`).

Tip (PowerShell): use new lines or `;` instead of `&&`.

## Build

```bash
# Basic
cd user-profiles-basic
npm run build

# Advanced
cd ../user-profiles-advanced
npm run build
```
Outputs go to each app's `build/` folder.

## Deploy (Vercel CLI)

```bash
npm install -g vercel
vercel login

# Basic
cd user-profiles-basic
npm run build
cd build
vercel --prod --name user-profiles-basic

# Advanced
cd ../../user-profiles-advanced
npm run build
cd build
vercel --prod --name user-profiles-advanced
```
Vercel returns public URLs you can share.

## Features

- Fetch 10 users and render profile cards
- Unique avatars via DiceBear v7: `https://api.dicebear.com/7.x/avataaars/svg?seed=USERNAME`
- Loading indicator while fetching
- Advanced app: responsive grid, edit modal with form, lifted state

## Tech Stack

- React 18 + CRA structure
- Basic: Bootstrap 4 (via CDN in `public/index.html`)
- Advanced: Ant Design (`Row`, `Col`, `Card`, `Modal`, `Form`, `Input`)

## Project Structure

```
/SimplyFI
  /user-profiles-basic
    src/App.js
    src/components/UserCard.js
    public/index.html (Bootstrap CDN)
  /user-profiles-advanced
    src/App.js (Ant Design layout + modal form)
    src/index.js (imports antd reset CSS)
```

## Notes

- DiceBear API updated to v7 to avoid deprecated endpoint warnings.
- `.gitignore` is added to both apps to exclude `node_modules/` and `build/`.
