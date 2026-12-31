# Lecture 03 — Building the Back End (Express + Mongoose)

> Tested on **Node.js v22.21.0**, **express 5**, **mongoose 9**, **MongoDB 6.0** (Windows).

## Is Lecture Mein Kya Seekhenge

1. Back-end server ka proper structure (config, app, routes, models)
2. Mongoose **model** aur validation
3. Data retrieval aur manipulation: CRUD, search, sort
4. Database connection aur data ka hamesha ke liye save hona (persistence)
5. AI ki madad se API generate/validate karne ka sahi tareeqa

**Pichle lectures se link:** Node course Lecture 15-16 mein humne `mongodb` driver se CRUD API banayi thi. Ab Mongoose se wohi kaam zyada saaf aur safe tareeqe se, aur is API ko React (Lecture 05) istemal karega.

---

## 1. Server Ka Structure

Ek file mein sab kuch likhna chhoti app tak theek hai. Bari app mein har cheez ki apni jagah hoti hai:

```
server/
  server.js        ← sirf: database se connect, phir listen
  app.js           ← Express app: middleware, routes, error handler  (tests isay import karenge)
  config.js        ← settings (port, MongoDB URI) environment variables se
  models/Book.js   ← book ka schema aur rules
  routes/books.js  ← /api/books ke saare routes
  scripts/seed.js  ← sample data bharne ki script
```

**`app.js` aur `server.js` alag kyun?** Jab hum tests likhenge (Lecture 11) tou app ko bina asli port kholay import kar sakenge.

## 2. Mongoose Model Aur Validation

```js
const bookSchema = new mongoose.Schema({
  title: { type: String, required: [true, "Title is required"], trim: true, maxlength: 150 },
  price: { type: Number, required: true, min: [0, "Price cannot be negative"] },
  stock: { type: Number, default: 0, validate: { validator: Number.isInteger, message: "Stock must be a whole number" } },
  // author, genre ...
}, { timestamps: true });
```

- `required`, `min`, `maxlength`, `trim`, `default` — database mein jane se **pehle** data check
- Custom `validate` — apna rule
- Galat data par Mongoose `ValidationError` phenkta hai, aur humara error handler (`app.js`) usay **400** `{"error":"Validation failed","details":{...}}` bana deta hai

## 3. Routes: CRUD, Search, Sort

| Kaam | Method + URL | Mongoose | Status |
|---|---|---|---|
| Sab books (search, sort) | `GET /api/books?q=&author=&genre=&sort=` | `Book.find(filter).sort(...)` | 200 |
| Ek book | `GET /api/books/:id` | `Book.findById(id)` | 200 / 404 |
| Nayi book | `POST /api/books` | `Book.create(data)` | **201** / 400 |
| Update | `PUT /api/books/:id` | `Book.findByIdAndUpdate(id, data, { returnDocument: "after", runValidators: true })` | 200 / 404 |
| Delete | `DELETE /api/books/:id` | `Book.findByIdAndDelete(id)` | **204** / 404 |

### Zaroori Nukte

- **Search:** `q` title/author mein, `author` partial match, `genre` poora match (case-insensitive). User ka text **regex ke special characters se escape** karte hain (`textFilter`), warna `?q=(.*` jaisi cheez error ya masla bana sakti hai.
- **Sort:** sirf allowed values (`title`, `-price`, ...). `-` ka matlab bari se chhoti.
- **Fields whitelist:** `pickBookFields` sirf `title, author, genre, price, stock` leta hai. Koi `{"hacker":"x"}` bheje tou ignore.
- **`checkId`:** `/api/books/abc` jaisi ghalat id MongoDB tak jaye us se pehle 400.
- **`runValidators: true`:** update par bhi schema ke rules lagte hain (warna update mein validation nahi chalti).
- **Express 5 aur async:** `async` route ka error khud error handler tak pohanch jata hai, har route mein `try/catch` nahi.

## 4. AI-Assisted API Generation Aur Validation

AI (ChatGPT, Gemini, Copilot...) se CRUD boilerplate bohat tez ban jata hai, lekin **zimmedari hamari** hai.

**Workflow:**
1. **Spec likhein** (aap ka design): fields, rules, URLs, status codes
2. **Saaf prompt** dein:
   > "Express 5 + Mongoose 9 mein Book model (title, author, genre, price >= 0, stock integer) aur CRUD router banao. Validation errors par 400, id ghalat par 400, na milne par 404. Sirf yeh fields qubool karo."
3. **Generated code parhein** (copy-paste nahi)
4. **Checklist se validate karein:**
   - [ ] Sirf allowed fields qubool hote hain? (mass assignment)
   - [ ] User ka text regex/query mein safe hai?
   - [ ] Ghalat id / na milne wale resource par sahi status?
   - [ ] Update par validation chalti hai?
   - [ ] Secrets code mein tou nahi?
   - [ ] Purane/deprecated methods tou nahi? (docs se check)
5. **Test karein** (Postman / agle tests lectures mein automated)

AI kabhi purani library ka code ya aisa method bhi de deta hai jo maujood hi nahi. Isliye **chalayein, test karein, docs se milayein.**

## 5. Chalane Ka Tareeqa

```bash
cd server
npm install
npm run seed      # 15 sample books database mein daalta hai
npm run dev
```

```
Seeded 15 books
Connected to MongoDB
Server running at http://localhost:5000
```

(Client ko is lecture mein chalana zaroori nahi; wo Lecture 02 wala hi hai.)

**Test (PowerShell):**

```powershell
Invoke-RestMethod "http://localhost:5000/api/books?author=austen"
Invoke-RestMethod -Method Post -Uri http://localhost:5000/api/books -ContentType "application/json" -Body '{"title":"New Book","author":"Me","genre":"Fiction","price":500,"stock":3}'
```

### Expected Results (humare test ke)

| Request | Status | Jawab |
|---|---|---|
| `GET /api/books` | 200 | 15 books (title ke hisab se, pehli `Aangan`) |
| `GET /api/books?author=maududi` | 200 | Tafheem-ul-Quran |
| `GET /api/books?genre=seerah&sort=title` | 200 | Ar-Raheeq Al-Makhtum, Seerat-un-Nabi |
| `GET /api/books?sort=-price` | 200 | Sab se mehngi pehle (`Riyad-us-Saliheen`, 2500) |
| `GET /api/books?q=(.*` | 200 | `[]` (crash nahi) |
| `POST` sahi data | **201** | Nayi book, `title` ke aas paas ke spaces hat jate hain |
| `POST` `{"title":"","price":-5,"stock":1.5}` | **400** | `{"error":"Validation failed","details":{"title":"Title is required","author":"Author is required","genre":"Genre is required","price":"Price cannot be negative","stock":"Stock must be a whole number"}}` |
| `POST` toota hua JSON | 400 | `{"error":"Invalid JSON"}` |
| `GET /api/books/abc` | 400 | `{"error":"Invalid id"}` |
| `GET /api/books/aaaaaaaaaaaaaaaaaaaaaaaa` | 404 | `{"error":"Book not found"}` |
| `PUT` price `-1` | 400 | `{"error":"Validation failed","details":{"price":"Price cannot be negative"}}` |
| `DELETE` | **204** | khali; dobara → 404 |

## Common Questions / Confusions

**Q1. Mongoose mein `_id` aur `__v` kya hain?**
`_id` har document ki unique pehchan (ObjectId). `__v` Mongoose ka internal version number hai; aap ignore kar sakte hain.

**Q2. `Book.create()` aur `new Book().save()` mein farq?**
Natija same; `create` ek step mein banata aur save karta hai.

**Q3. `ValidationError` aur `CastError` kya hain?**
`ValidationError` schema ke rules todne par. `CastError` jab value ka type theek na ho (jaise ghalat ObjectId). Humne id ko `checkId` se pehle hi pakar liya.

**Q4. Seed script har dafa purani books kyun delete karti hai?**
Taake har dafa wohi 15 books hon aur output predictable rahe. Asli data par kabhi aisi script na chalayein.

**Q5. `dev` mein server restart hota rehta hai?**
`node --watch` file save hote hi restart karta hai; zaroorat par `Ctrl + C`.

## Quick Recap

- Structure: `server.js` (start), `app.js` (app), `routes/`, `models/`, `config.js`
- Mongoose schema = rules; invalid data database tak nahi jata
- CRUD: `create`, `find`, `findById`, `findByIdAndUpdate` (`runValidators`), `findByIdAndDelete`
- Search/sort: user input escape karein, sirf allowed sort values
- Fields whitelist karein, id check karein, sahi status codes dein
- AI se code generate karein lekin parhein, checklist se check karein, test karein

**Assignment:** [`assignment.md`](assignment.md)
