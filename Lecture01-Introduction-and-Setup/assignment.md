# Lecture 01 — Assignment: Setup & First Full-Stack Page

## Task 1 — Setup ka saboot

Screenshots dein: `node -v`, `npm -v`, `mongosh` (connected), aur browser mein chalti hui app (**Server: ok**, **Database: connected**).

## Task 2 — Health route badhayen

`server/server.js` ke `/api/health` ke jawab mein do cheezein aur jorein:

- `uptime` — server kitne seconds se chal raha hai (`Math.round(process.uptime())`)
- `node` — Node ka version (`process.version`)

`client/src/App.jsx` mein dono ko list mein dikhayen (`Uptime: 12 seconds`, `Node: v22.21.0`).

## Task 3 — Mongoose practice

`server/` mein `customers-demo.js` banayen (`01-mongoose-demo.js` jaisa) jis mein:

1. `Customer` schema: `name` (zaroori), `email` (zaroori), `city` (zaroori), `age` (number, 18 se kam nahi)
2. 5 customers insert karein (kam az kam 2 ek hi city ke)
3. Print karein:

```
Inserted: 5
Customers in Karachi: 2
Rejected: Path `name` is required.
```

(Teesri line ke liye jaan boojh kar ek customer bina `name` ke banane ki koshish karein.)

## Task 4 — Chhote jawab

1. MERN ke har harf ka kaam ek ek line mein likhein.
2. Vite ka proxy kya karta hai aur uski zaroorat kyun parti hai?
3. API key React code mein kyun nahi rakhte?

## Submit Karein

- Screenshots, `server.js`, `App.jsx`, `customers-demo.js`
- Task 4 ke jawab
