# User Profiles (Basic)

A React app that fetches 10 users from `https://jsonplaceholder.typicode.com/users` and displays them as Bootstrap cards with DiceBear avatars.

## Scripts

- `npm install` – install dependencies
- `npm start` – dev server at `http://localhost:3000`
- `npm run build` – production build in `build/`

## Tech

- React 18 (CRA structure)
- Bootstrap 4 (CDN in `public/index.html`)
- DiceBear v7 avatars (`https://api.dicebear.com/7.x/avataaars/svg?seed=USERNAME`)

## Features

- Loading spinner while fetching
- Cards show name, username, email, phone, website, address, company

## Structure

- `src/App.js` – fetches users and renders grid
- `src/components/UserCard.js` – single user card
- `public/index.html` – includes Bootstrap

## Deploy

Static deploy the `build/` folder. Example (Vercel):

```bash
npm install -g vercel
npm run build
cd build
vercel --prod
```
