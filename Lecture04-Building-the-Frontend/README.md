# Lecture 04 — Building the Front End: Project Structure, Pages, Forms & UI Libraries

> Tested on **react 19**, **react-router-dom 7**, **vite 8**, **vitest 5** (Windows). Is lecture mein bhi data abhi sample hai; API Lecture 05 mein judegi.

## Is Lecture Mein Kya Seekhenge

1. React project ka structure aur files ko organise karna
2. UI banana: pages, navigation (React Router), forms aur validation
3. Front-end frameworks/libraries kab aur kyun (efficiency ke liye)
4. AI-powered component ka ek chhota example

**Pichle lectures se link:** Lecture 02 mein components aur state seekhe. Ab app bari ho rahi hai — ek `App.jsx` mein sab rakhna mushkil hai, isliye structure aur pages.

---

## 1. Project Structure

```
client/src/
  main.jsx          ← shuruaat; BrowserRouter yahan lagta hai
  App.jsx           ← frame: shared state + routes
  App.css
  components/       ← chhote, dobara istemal hone wale tukray (BookCard, Navbar, SearchBox...)
  pages/            ← poora "screen" jo ek URL par dikhta hai (HomePage, BooksPage, AddBookPage...)
  utils/            ← aam JavaScript functions (React ke baghair) — test karna aasan
  data/             ← sample data
```

| | **Component** | **Page** |
|---|---|---|
| Kya | Chhota tukra | Poori screen |
| Mila kar | Pages banate hain | URL se judi hoti hai |
| Misal | `BookCard`, `Navbar` | `BooksPage`, `AddBookPage` |

**Usool:** ek file ka ek kaam; naam se pata chale ke us mein kya hai; `utils/` mein React na ho tou test aasan.

## 2. Pages Aur Navigation: React Router

Normal website mein link par click karne se naya HTML page load hota hai. **Single Page Application (SPA)** mein browser ek hi page rakhta hai aur React sirf screen badalta hai — tez aur smooth.

```jsx
<BrowserRouter>                      // main.jsx
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/books" element={<BooksPage />} />
    <Route path="/add" element={<AddBookPage />} />
    <Route path="*" element={<NotFoundPage />} />   // koi aur URL = 404 page
  </Routes>
</BrowserRouter>
```

| Cheez | Kaam |
|---|---|
| `<Link to="/books">` | Page reload kiye baghair link |
| `<NavLink>` | `Link` + jo page khula ho uski `active` class |
| `useNavigate()` | Code se doosre page par jana (form submit ke baad) |

## 3. Forms Aur Validation

`AddBookPage` ka form **controlled** hai: har input ki value state mein.

- **Ek handler sab inputs ke liye:** `name` attribute se pata chalta hai kaun sa field badla: `setForm({ ...form, [name]: value })`
- `onSubmit` mein `event.preventDefault()` (warna browser page reload karta hai)
- **`validate(form)`** ek object lauta hai: `{ title: "Title is required", ... }`. Khali object = sab theek.
- Errors input ke neeche dikhate hain; theek hone par hi data aage bhejte hain

> **Yaad rakhein:** browser ki validation sirf **user ki sahulat** ke liye hai. Asal hifazat server karta hai (Lecture 03 aur 08), kyunke koi bhi browser bypass kar ke seedha server ko request bhej sakta hai.

## 4. Front-End Frameworks / Libraries (Efficiency Ke Liye)

Har cheez khud likhna waqt leta hai. Ready-made tools:

| Tool | Kya deta hai | Kab |
|---|---|---|
| **React Router** | Pages/navigation | Jab ek se zyada screens hon (humne use kiya) |
| **Bootstrap** | Ready CSS classes (grid, buttons, forms) | Jaldi professional dikhna, CSS kam likhna |
| **Tailwind CSS** | Chhoti utility classes (`p-4 flex`) | Custom design, HTML mein hi styling |
| **Material UI (MUI)** | Tayyar React components (Button, TextField, Dialog) | Bari apps jahan consistent, tayyar UI chahiye |
| **Form libraries** (React Hook Form) | Bari forms ka kaam asaan | Bohat fields aur complex validation |

**Kaise chunein?** team ko kya aata hai, design ki azaadi kitni chahiye, aur app ka size. Seekhne ke liye pehle plain CSS (jaisa humne kiya) taake buniyad pakki ho, phir library.

## 5. AI-Powered Component

`AddBookPage` mein jab aap **genre** likhte hain, form **price suggest** karta hai (`utils/priceAdvisor.js`): usi genre ki books ki average price, 50 tak round.

```
Genre: Seerah  →  Suggested price: Rs. 2000 (average of 2 books in this genre)
```

Abhi yeh simple hisab hai (simulated). Asli AI model usay behtar bana sakta hai (jaise book ka naam aur description dekh kar), lekin component ka dhancha wohi rehta: **data dekho → suggestion dikhao → user chune.** (Real AI features Lecture 12 mein.)

## 6. Is Lecture Ki Files (Naya / Badla Hua)

| File | Kaam |
|---|---|
| `src/main.jsx` | `BrowserRouter` |
| `src/App.jsx` | Routes + shared `books` state (abhi memory mein) |
| `src/components/Navbar.jsx` | `NavLink` wali navigation + theme button |
| `src/pages/HomePage.jsx` | Welcome + 3 featured books |
| `src/pages/BooksPage.jsx` | Search, filter, list (Lecture 02 ka logic yahan aa gaya) |
| `src/pages/AddBookPage.jsx` | Controlled form, validation, price suggestion |
| `src/pages/NotFoundPage.jsx` | 404 page |
| `src/utils/priceAdvisor.js` | AI-style price helper |

## 7. Chalane Ka Tareeqa

```bash
cd client
npm install
npm run dev
```

**Expected:**

| Aap kya karein | Kya hona chahiye |
|---|---|
| `http://localhost:5173/` | "We have 12 books" aur 3 featured cards |
| **Books** link | 12 cards, bina page reload ke |
| `/koi-aur-page` | "404 - Page not found" |
| **Add Book** par khali form submit | Title, Author, Genre, Price ke errors |
| Genre mein `Seerah` likhein | "Suggested price: Rs. 2000 (average of 2 books in this genre)" |
| Sahi form submit | **Books** page par, 13 cards, nayi book list mein |

(Nayi book abhi sirf memory mein hai: page refresh karte hi chali jati hai. Database se Lecture 05 mein judegi.)

## Common Questions / Confusions

**Q1. `Link` aur `<a>` mein farq?**
`<a>` poora page reload karta hai (state ghayab). `Link` sirf screen badalta hai.

**Q2. URL seedha type karne par (`/books`) page kaam kyun karta hai?**
Vite dev server har URL par `index.html` deta hai aur React Router dekhta hai konsa page dikhana hai. Production mein bhi server ko aisa karna parta hai (Lecture 10).

**Q3. `preventDefault()` na likhein tou?**
Form submit par browser page reload kar deta hai aur state ghayab ho jati hai.

**Q4. `useNavigate` kab, `Link` kab?**
Link par click ke liye `Link`. Kaam hone ke baad (form save) code se jana ho tou `useNavigate`.

**Q5. Components bohat chhote kyun?**
Dobara istemal, parhna aur test karna aasan. Lekin zaroorat se zyada na todein: jab ek tukra do jagah chahiye tab alag karein.

## Quick Recap

- `components/` (chhote tukray), `pages/` (screens), `utils/` (plain JS), `services/` (API — Lecture 05)
- React Router: `BrowserRouter`, `Routes`, `Route`, `Link`/`NavLink`, `useNavigate`; `path="*"` = 404
- Controlled form: ek handler, `preventDefault`, `validate()` se errors
- Browser validation sahulat hai, server validation hifazat hai
- Libraries (Bootstrap, Tailwind, MUI) kaam bachati hain; seekhne ke liye pehle plain CSS
- AI component: data dekho → suggestion dikhao → user chune

**Assignment:** [`assignment.md`](assignment.md)
