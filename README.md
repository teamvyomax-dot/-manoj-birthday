# Manoj's Birthday Surprise 🎁

A small full-stack birthday site:
- **Frontend**: a gift box you untie to reveal a birthday message, a memories grid, and a live "Wall of Wishes" guestbook.
- **Backend**: a tiny Node/Express API that saves every wish to disk so they're there for good (not just in the browser).

## 1. Run it locally

You need [Node.js](https://nodejs.org) installed (v18+ recommended).

```bash
cd backend
npm install
npm start
```

Then open **http://localhost:3000** in your browser. The backend also serves the frontend, so that one command runs the whole site.

## 2. Customize it before sending

A few things worth editing in `frontend/index.html`:

- **The message** (`<section class="message">`) — replace the placeholder paragraph with something real and specific to Manoj. Delete the `.message__edit-note` paragraph once you have.
- **The memories grid** (`<section class="memories">`) — each `.memory-tile` is a placeholder. Replace a tile with a real photo, e.g.:
  ```html
  <figure class="memory-tile">
    <img src="memories/photo-1.jpg" alt="Manoj and friends at the lake" style="width:100%;height:100%;object-fit:cover;border-radius:12px;" />
  </figure>
  ```
  Drop your photos into a new `frontend/memories/` folder.
- **The seeded wish** in `backend/wishes.json` — swap "The whole gang" for a real first message so the guestbook doesn't look empty when Manoj opens it.

## 3. Let friends add their own wishes

Anyone who has the link can scroll to "The Wall of Wishes," type their name and a message, and it's saved permanently in `backend/wishes.json` on the server — visible to everyone who loads the page afterward.

## 4. Send it to Manoj (deploy it)

Right now it only runs on your own machine. To make it a real link you can share:

1. Push this folder to a GitHub repo.
2. Deploy the `backend/` folder (it serves the frontend too) to a free host like **Render**, **Railway**, or **Fly.io** — point the start command at `npm start`.
3. Share the resulting URL with Manoj and friends.

If you'd like help with the actual deployment step, just ask — I can walk through it for whichever host you pick.

## Project structure

```
manoj-birthday/
├── backend/
│   ├── server.js       # Express server + guestbook API
│   ├── package.json
│   └── wishes.json     # guestbook data (auto-updated)
└── frontend/
    ├── index.html
    ├── style.css
    └── script.js
```
