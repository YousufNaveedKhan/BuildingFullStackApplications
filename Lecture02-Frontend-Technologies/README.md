# Lecture 02 — Front-End Technologies: CSS, Responsive Design & React Components

> Tested on **react 19**, **vite 8**, **vitest 5** (Windows). Is lecture mein sirf front end hai; back end Lecture 01 wala hi hai.

## Is Lecture Mein Kya Seekhenge

1. CSS styling ke tareeqe (inline, CSS file, CSS Modules, CSS variables)
2. Layout: Flexbox aur Grid
3. Responsive design aur media queries
4. React components, props, state (`useState`), lifting state up
5. AI-enhanced UI widgets (suggestions) ka concept

**Pichle lecture se link:** Lecture 01 mein ek hi component tha. Aaj usay Bookstore ka asli chehra denge: books ki cards, search, filter, dark mode.

---

## 1. CSS Styling Ke Tareeqe

| Tareeqa | Kaise | Kab |
|---|---|---|
| **Inline style** | `style={{ color: "red" }}` | Chhoti, ek jagah ki cheez (hamare price ka rang) |
| **Global CSS file** | `import "./App.css"` | Poori app ka layout, theme |
| **CSS Modules** | `BookCard.module.css` + `className={styles.card}` | Component ki apni styling; naam doosri jagah takrate nahi |
| **CSS variables** | `--bg: #fff;` aur `var(--bg)` | Theme (light/dark) ek jagah se badalna |

**Dark mode kaise kaam karta hai:** `<div data-theme="dark">` lagane se `[data-theme="dark"]` wale variables active ho jate hain, aur poori app ke rang ek saath badal jate hain.

## 2. Layout: Flexbox Vs Grid

| | Flexbox | Grid |
|---|---|---|
| Direction | **Ek** (row ya column) | **Do** (rows aur columns) |
| Kab | Navbar, toolbar, chhoti rows | Cards ki grid, poora page layout |
| Hamare code mein | `.header`, `.toolbar` | `.grid` |

```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}
```

`auto-fill` + `minmax` ka matlab: jitne 220px ke cards screen mein samayein, utne columns — **khud ba khud responsive**.

## 3. Responsive Design

**Responsive** = ek hi website mobile, tablet aur laptop par achhi dikhe.

- `index.html` mein `<meta name="viewport" content="width=device-width, initial-scale=1.0">` zaroori hai
- **Media query:** screen ki chaurai ke hisab se alag CSS

```css
@media (max-width: 600px) {
  .toolbar { flex-direction: column; }   /* phone par search aur filter upar neeche */
  .grid { grid-template-columns: 1fr; }  /* ek column */
}
```

**Khud test karein:** browser mein **F12 → Device toolbar** (phone ka icon) ya window ko chhota karein.

## 4. React: Components, Props, State

- **Component** = ek function jo HTML jaisa (JSX) return karta hai: `function BookCard({ book }) { ... }`
- **Props** = component ke inputs (parent se child ko). Child unhein badal nahi sakta.
- **State** (`useState`) = component ki yaaddasht. Badalne par React screen khud dobara banata hai.
- **Controlled input:** input ki value state mein hoti hai: `value={query} onChange={...}`
- **Lifting state up:** do components ko ek hi data chahiye tou state un ke **common parent** (`App`) mein rakhein aur props se neeche bhejein. Yahan `query` aur `genre` `App` mein hain, aur `SearchBox`, `GenreFilter`, `BookList` unhein props se lete hain.
- **Derived data:** `visibleBooks` alag state nahi — har render par `books.filter(...)` se nikalte hain.
- **`key`:** list ke har item ko unique `key` dein (`key={book.id}`) taake React pehchane kaun sa item badla.

```
App (state: query, genre, theme)
 ├─ SearchBox   (props: value, onChange)
 ├─ GenreFilter (props: genres, value, onChange)
 ├─ SuggestionBox
 └─ BookList → BookCard × 12
```

## 5. AI-Enhanced UI Widgets

Aaj kal UI mein aise widgets aam hain: search suggestions, autocomplete, "aap ko yeh pasand aa sakta hai", chat assistant, smart form hints.

Humne `SuggestionBox` banaya: aap type karte hain, wo **kyun** suggest kar raha hai (title/author/genre) bata kar top 3 books dikhata hai. **Abhi yeh browser mein simple logic se simulate hota hai** (`utils/suggestions.js`) — asli AI Lecture 12 mein jurega, widget wohi rahega.

Achhe AI widget ke usool: (1) **wajah dikhayein** ("same author"), (2) user ka control rahe (click karke chun sake, ignore kar sake), (3) saaf likhein ke yeh AI/suggestion hai.

## 6. Files

| File | Kaam |
|---|---|
| `client/src/App.jsx` | State (query, genre, theme), layout |
| `client/src/App.css` | Variables, Flexbox, Grid, media query |
| `client/src/components/BookCard.jsx` + `.module.css` | Card (CSS Modules + inline style) |
| `client/src/components/BookList.jsx` | Cards ki list ya "No books" |
| `client/src/components/SearchBox.jsx`, `GenreFilter.jsx` | Controlled inputs |
| `client/src/components/SuggestionBox.jsx` + `utils/suggestions.js` | AI-style widget |
| `client/src/components/ServerStatus.jsx` | Lecture 01 wala health check |
| `client/src/data/sampleBooks.js` | 12 sample books (abhi API ki jagah) |

## 7. Chalane Ka Tareeqa

```bash
cd client
npm install
npm run dev
```

Browser mein **http://localhost:5173**. (Back end chalaye baghair bhi chalta hai; sirf upar "server: not reachable" likha aayega.)

**Expected:**

| Aap kya karein | Kya hona chahiye |
|---|---|
| Shuru mein | 12 cards |
| Search mein `maududi` | 1 card (Tafheem-ul-Quran) |
| Genre `Seerah` | 2 cards |
| Search mein `umera` | 2 cards (Alif, Peer-e-Kamil) + same-author suggestions |
| Suggestion par click | Search box mein us book ka naam aa jata hai |
| `zzzz` likhein | "No books match your search." |
| **Dark mode** button | Poori app ke rang badal jate hain |
| Window chhoti karein (600px se kam) | Cards ek column mein, toolbar upar neeche |

## Common Questions / Confusions

**Q1. CSS Modules mein class ka naam kyun badal jata hai?**
Build ke waqt `card` ban jata hai `_card_1a2b3` jaisa unique naam, taake do components ki `card` class aapas mein na takrayen.

**Q2. State mein derived data kyun nahi rakhte?**
Do jagah ek hi cheez rakhne se dono ka mel kharab ho sakta hai. Jo cheez calculate ho sakti hai usay calculate karein.

**Q3. Props badal kyun nahi sakte?**
React mein data neeche ki taraf behta hai. Child ko kuch badalna ho tou parent ka function (`onChange`) props mein ata hai.

**Q4. `key` na dein tou?**
Console mein warning aati hai aur list badalne par React ghalat items ko reuse kar sakta hai.

**Q5. `className` kyun, `class` kyun nahi?**
JSX asal mein JavaScript hai aur `class` JavaScript ka reserved word hai.

## Quick Recap

- Styling: inline (chhota), global CSS (layout), CSS Modules (component), variables (theme)
- Flexbox = ek direction, Grid = do; `auto-fill minmax` se responsive grid
- Media query screen ki chaurai ke hisab se CSS badalti hai
- Component = function, props = input, state = yaaddasht; state upar (parent) le jao
- AI widget: wajah dikhao, control user ke paas, label lagao

**Assignment:** [`assignment.md`](assignment.md)
