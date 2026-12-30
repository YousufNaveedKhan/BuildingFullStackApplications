# Lecture 02 — Assignment: Bookstore UI Improvements

Lecture 02 ke code mein yeh badlav karein (sab sample data par, back end ke baghair).

## Task 1 — Sort

Toolbar mein ek `SortSelect` component (naya file) jo yeh options de: **Title (A-Z)**, **Price: low to high**, **Price: high to low**. Sort ki state `App` mein ho aur list us hisab se sorted nazar aaye.

Expected: **Price: low to high** par pehli card **Aangan (Rs. 900)** aur aakhri **Riyad-us-Saliheen (Rs. 2500)**.

## Task 2 — Price range

Do number inputs (`Min price`, `Max price`) jo books ko price ke hisab se filter karein (dono optional).

Expected: Min `1000`, Max `1300` par Tafheem-ul-Quran, Maariful Quran, Zavia aur Peer-e-Kamil nazar aayein; koi na ho tou "No books match your search."

## Task 3 — Result count badge

`ResultCount` component banayen jo `12 books` ya `1 book` likhe (search/filter ke hisab se badle). Iski styling **CSS Module** (`ResultCount.module.css`) se karein.

## Task 4 — Responsive

Media query jorein: **1000px ya zyada** screen par cards ki grid mein kam az kam **4 columns** dikhein (`repeat(4, 1fr)`), 600px se kam par ek column. DevTools ke device toolbar se tino sizes ke screenshots dein.

## Task 5 — Widget behtar banayen

`SuggestionBox` mein har suggestion ke sath book ki **price** bhi dikhayen (`Alif — Rs. 2400 (same author)`).

## Task 6 — Chhote jawab

1. Props aur state mein kya farq hai?
2. Flexbox aur Grid mein se aap navbar ke liye kya chunenge aur books ki cards ke liye kya? Kyun?
3. `key` kyun zaroori hai?

## Submit Karein

- Naye/badle hue files
- Screenshots (Task 1, 2, 4)
- Task 6 ke jawab
