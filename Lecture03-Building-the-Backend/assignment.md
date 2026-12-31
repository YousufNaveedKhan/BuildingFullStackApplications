# Lecture 03 — Assignment: Customers API with Mongoose

Bookstore ke back end mein **Customers** ki API jorein (`models/Customer.js`, `routes/customers.js`, `app.js` mein `/api/customers` mount).

## Customer Model

| Field | Rules |
|---|---|
| `name` | zaroori, trim |
| `email` | zaroori, `unique: true`, lowercase |
| `city` | zaroori |
| `age` | number, 18 se kam nahi (optional) |

## Routes

| Method | URL | Kaam | Status |
|---|---|---|---|
| GET | `/api/customers` | Sab. Search: `?name=` (partial) aur `?city=` (poora, case-insensitive) | 200 |
| GET | `/api/customers/:id` | Ek customer | 200 |
| POST | `/api/customers` | Naya customer | **201** |
| PUT | `/api/customers/:id` | Update | 200 |
| DELETE | `/api/customers/:id` | Hatana | **204** |

## Qaide

1. Galat data par **400** (Mongoose validation) — `details` ke sath
2. Ghalat id **400**, na milne par **404**
3. Search mein kuch na mile tou **404** `{"error":"No customers found"}`
4. Sirf allowed fields qubool hon (whitelist)

## Seed Script

`scripts/seed-customers.js` jo **kam az kam 50 customers** insert kare (naam/email/city ek loop se bana sakte hain; kam az kam 5 alag shehar). Print: `Seeded 50 customers`.

## Sochne Wala Sawal (Bonus)

Ek hi `email` dobara POST karein. Abhi kya status aata hai? Kyun? (Hint: MongoDB ka duplicate key error `E11000`.) Isay **409 Conflict** `{"error":"Email already exists"}` banane ka tareeqa socho aur likho (code Lecture 08 mein aayega).

## Expected (apne data par)

| Request | Status |
|---|---|
| `GET /api/customers` | 200, 50+ entries |
| `GET /api/customers?city=karachi` | 200, sirf Karachi |
| `GET /api/customers?name=zzzz` | 404 |
| `POST` bina `email` ke | 400 |
| `GET /api/customers/abc` | 400 |

## Submit Karein

- Naye files, seed script
- Postman screenshots: ek search, ek 404, ek 400, duplicate email ka natija
