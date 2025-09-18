# User Profiles (Advanced)

Responsive React app using Ant Design that fetches 10 users from `https://jsonplaceholder.typicode.com/users` and displays them as cards with editable details and avatars from DiceBear.

## Scripts

- `npm install` – install dependencies
- `npm start` – dev server (usually `http://localhost:3000` or next free port)
- `npm run build` – production build in `build/`

## Tech

- React 18 (CRA)
- Ant Design (`Row`, `Col`, `Card`, `Button`, `Modal`, `Form`, `Input`)
- DiceBear v7 avatars (`https://api.dicebear.com/7.x/avataaars/svg?seed=USERNAME`)

## Features

- Responsive grid (`xs=24`, `sm=12`, `md=8`, `lg=6`)
- Card actions: Edit (opens modal), Delete
- Edit modal with form; state is lifted to `App.js`
- Displays name, username, email, phone, website, address, company

## Structure

- `src/App.js` – fetch, responsive layout, actions, modal form
- `src/index.js` – imports `antd/dist/reset.css`

## Deploy

Static deploy the `build/` folder. Example (Vercel):

```bash
npm install -g vercel
npm run build
cd build
vercel --prod
```
