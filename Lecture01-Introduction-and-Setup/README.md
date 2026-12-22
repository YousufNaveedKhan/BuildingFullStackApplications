# Lecture 01 — Introduction to Full Stack & Development Setup

> Tested on **Node.js v22.21.0**, **MongoDB 6.0**, **express 5**, **mongoose 9**, **react 19**, **vite 8** (Windows).

## Is Lecture Mein Kya Seekhenge

1. Full Stack Development kya hai aur MERN ke 4 hisse
2. Node.js, Express, React aur MongoDB ki features
3. Development environment setup (Node, MongoDB, React/Vite, Mongoose)
4. AI SDKs/APIs ka setup (sirf tayyari)
5. Pehli full-stack app: React → Express → MongoDB ek line mein chalana

**Pichle course se link:** Node.js course mein humne server, Express aur MongoDB alag alag seekhe. Is course mein unhein **React** ke sath jor kar ek asli **Bookstore** app banayenge — har lecture us app mein ek naya hissa jorega.

---

## 1. Full Stack Kya Hai?

Har web app ke teen hisse hote hain:

| Hissa | Kaam | Hamari app mein |
|---|---|---|
| **Front end** | Jo user dekhta aur chhoota hai (browser mein) | React |
| **Back end** | Logic, security, data ka rasta (server par) | Node.js + Express |
| **Database** | Data hamesha ke liye save karna | MongoDB |

**Full Stack Developer** = jo teeno hisse bana sake.

### MERN Stack

| Harf | Technology | Kaam |
|---|---|---|
| **M** | MongoDB | Document database (JSON jaise documents) |
| **E** | Express.js | Node.js ka web framework (routes, middleware) |
| **R** | React | UI banane ki library (components) |
| **N** | Node.js | JavaScript ko server par chalane wala runtime |

**Sab JavaScript hai** — frontend, backend aur database ke documents (JSON) ek hi zubaan mein. Yehi MERN ka sab se bara faida hai.

### Request Ka Safar

```
 Browser (React)            Express (Node.js)             MongoDB
      │  1. fetch("/api/health")  │                          │
      │ ────────────────────────► │  2. Mongoose query       │
      │                           │ ───────────────────────► │
      │                           │ ◄─────────────────────── │  3. data
      │ ◄──────────────────────── │  4. JSON response        │
      │  5. React screen update   │                          │
```

## 2. Technologies Ki Features

| Technology | Khaas baatein |
|---|---|
| **Node.js** | JavaScript server par; non-blocking I/O; npm ka bara ecosystem *(Node course mein parha)* |
| **Express** | Minimal framework; routing, middleware, JSON; Node ke `http` ke upar bana |
| **React** | **Component-based** (UI chhote tukron mein); **JSX** (JavaScript mein HTML jaisa); **state** badalne par screen khud update; **virtual DOM** se tez |
| **MongoDB** | **Document** database (JSON jaise); schema flexible; **Mongoose** se rules (schema) lagaye jate hain |

## 3. Setup Checklist

| Cheez | Check | Expected |
|---|---|---|
| Node.js (20.19 ya naya) | `node -v` | `v22.x.x` |
| npm | `npm -v` | koi version |
| MongoDB chal raha ho | `mongosh` kholein | connect ho jaye |
| VS Code + Git | | installed |

**React project kaise banta hai:** (humne yeh pehle se bana kar `client/` folder mein diya hai)

```bash
npm create vite@latest client -- --template react
```

**Vite** ek tez development tool hai jo React app chalata aur build karta hai.

**Mongoose** (back end mein): `npm install mongoose` — MongoDB ke sath kaam ko asaan aur safe banata hai (schema, validation).

### AI SDKs Aur APIs Ka Setup (Tayyari)

AI features aage ke lectures mein aayenge. Abhi sirf tayyari:

- AI provider (jaise Google Gemini) se **API key** len
- Key **kabhi React (client) code mein nahi** — sirf back end ke `.env` mein (Node course Lecture 17-18 yaad karein)
- Jab zaroorat ho: `npm install @google/genai` (**server** folder mein)

## 4. Is Lecture Ki Files

| File | Kaam |
|---|---|
| `server/server.js` | Express server + MongoDB connection + `/api/health` route |
| `server/01-mongoose-demo.js` | Mongoose schema, model, create/find, validation (alag script) |
| `client/vite.config.js` | Vite ki settings, aur `/api` ko server par bhejne wala **proxy** |
| `client/index.html`, `src/main.jsx` | React app ka shuruaati point |
| `client/src/App.jsx` | Pehla React component: server se health poochta hai |

**Proxy kyun?** Browser mein React `localhost:5173` par chalta hai aur server `localhost:5000` par. Alag port = alag "origin", aur browser aksar aisi requests rok deta hai (**CORS**). Vite ka proxy `/api...` wali requests ko khud server tak pohancha deta hai, to React sirf `fetch("/api/health")` likhta hai.

## 5. Chalane Ka Tareeqa

**Terminal 1 (back end):**

```bash
cd server
npm install
npm run dev
```

```
Connected to MongoDB
Server running at http://localhost:5000
```

**Terminal 2 (front end):**

```bash
cd client
npm install
npm run dev
```

Browser mein **http://localhost:5173** kholen:

```
Bookstore
React (front end) talking to Express and MongoDB (back end).
 • Server: ok
 • Database: connected
 • Server time: 2026-12-22T10:48:41.674Z
```

### Mongoose Demo

```bash
cd server
node 01-mongoose-demo.js
```

```
Created: Peer e Kamil | has _id: true | has createdAt: true
Found 1 book(s) by Umera Ahmed
Rejected: Path `author` is required.
```

- `Schema` = book ka shakal aur rules; `model` = collection se baat karne ka tool
- `timestamps: true` se `createdAt`/`updatedAt` khud ban jate hain
- `author` ke baghair book banane par Mongoose **khud rok deta hai**

## Common Questions / Confusions

**Q1. `Could not connect to MongoDB: ECONNREFUSED`?**
MongoDB chal nahi raha. Windows Services mein `MongoDB` start karein.

**Q2. Page par "Could not reach the server"?**
Back end (Terminal 1) chal nahi raha, ya port 5000 par kuch aur chal raha hai.

**Q3. Do alag terminals kyun?**
Development mein front end (Vite, port 5173) aur back end (Express, port 5000) alag programs hain. Production mein (Lecture 10) ek hi server dono sambhal sakta hai.

**Q4. `npm run dev` ka kya farq `npm start` se?**
Server mein `dev` file badalte hi restart karta hai (`node --watch`). `start` sirf ek dafa chalata hai.

**Q5. Mongoose aur Node course wale `mongodb` driver mein farq?**
Driver seedha hai aur kam rules. Mongoose uske upar schema, validation aur asaan methods deta hai.

## Quick Recap

- Full stack = front end + back end + database; MERN = MongoDB + Express + React + Node
- Sab JavaScript, data JSON — teeno hisse ek zubaan mein
- React component-based hai; Vite usay chalata hai; proxy CORS se bachata hai
- Mongoose = schema + validation + asaan MongoDB code
- API keys sirf back end mein, `.env` ke andar

**Assignment:** [`assignment.md`](assignment.md)
