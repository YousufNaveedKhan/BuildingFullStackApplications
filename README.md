# Building Full Stack Applications (MERN)

Lecture-wise notes, tested code and assignments for building full-stack web applications with **M**ongoDB, **E**xpress, **R**eact and **N**ode.js.

**Taught by:** Yousuf Naveed Khan, Senior Faculty
**Hosted by:** Aptech Gulshan 2, Karachi

## Repository Structure

Each lecture has its own folder named `LectureNN-Topic`. A lecture folder contains a complete, runnable copy of the example app (the **Bookstore**) as it looks at the end of that lecture, so any lecture can be run on its own:

```
LectureNN-Topic/
  README.md        notes, what is new in this lecture, expected output, common questions
  assignment.md    self-study tasks
  server/          Express + MongoDB (Mongoose) back end
  client/          React (Vite) front end
```

Lecture notes are written in Roman Urdu with light English; code and technical terms are in English.

## Prerequisites

- Completion of the Node.js course (Node.js, Express, MongoDB basics)
- Node.js 20.19 or newer (22 LTS recommended) and npm
- MongoDB running on your computer (`mongodb://127.0.0.1:27017`)
- [VS Code](https://code.visualstudio.com) and Git

## How to Run a Lecture's App

Open **two terminals** inside the lecture folder.

```bash
# Terminal 1 - back end (http://localhost:5000)
cd server
npm install
npm run dev

# Terminal 2 - front end (http://localhost:5173)
cd client
npm install
npm run dev
```

Then open <http://localhost:5173> in the browser.

Code in this repository is tested on Node.js v22.21.0.
