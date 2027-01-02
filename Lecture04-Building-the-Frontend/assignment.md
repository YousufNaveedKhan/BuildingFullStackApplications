# Lecture 04 — Assignment: More Pages & a Better Form

## Task 1 — About page

Naya page `AboutPage` (`/about`) jis mein dukaan ke baare mein 3-4 lines hon, Navbar mein link, aur `App.jsx` mein route. Jo page mojood na ho (`/xyz`) wahan 404 page dikhna chahiye.

## Task 2 — Footer component

`Footer` component banayen jo har page ke neeche nazar aaye: `© 2026 Bookstore — N books` (N = books ki tadad `App` ki state se props ke zariye).

## Task 3 — Form behtar banayen

`AddBookPage` mein:

1. **Genre** ke liye text input ki jagah dropdown (`select`) jis mein mojooda genres hon (books se nikalein) aur "Other" ka option
2. `Stock` ka field (whole number, 0 ya zyada) validate karein: ghalat ho tou `Stock must be a whole number, 0 or more`
3. Submit hone par button par `Saving...` aur kamyabi ke baad page `/books` par jaye

## Task 4 — Naya AI-style component

`TitleHelper` component: jab user **Title** likhe tou neeche suggestion dikhaye **"Similar existing book: ..."** (agar kisi mojooda book ke title mein user ka text hai). Logic `utils/` ki plain function mein ho (React ke baghair test ho sake).

Expected: Title mein `alif` likhne par `Similar existing book: Alif`.

## Task 5 — Library ka muqabla

Bootstrap, Tailwind aur Material UI mein se kisi **do** ko chunein. Unki official site se dekh kar table banayen: (a) install karne ka command, (b) ek button ka code, (c) aap ki raay mein kis project ke liye behtar hai.

## Task 6 — Chhote jawab

1. Component aur page mein kya farq hai?
2. Browser mein validation hone ke bawajood server par dobara validation kyun?
3. SPA kya hai aur `Link` normal `<a>` se behtar kyun hai?

## Submit Karein

- Naye/badle hue files aur screenshots
- Task 5 ki table, Task 6 ke jawab
