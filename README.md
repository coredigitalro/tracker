# Regim

Dashboard personal pentru programul zilnic — școală, admitere ASE Cibernetică, auto școală, sală/box, business și pregătire C2. Include o aplicație separată de jurnal pentru sală.

## Ce conține

- **`/`** — programul pe faze (acum / după auto școală / din noiembrie), grilă săptămânală cu bife care se salvează local, plus planurile pentru Matematică ASE, Bac (Română/Biologie/Matematică) și Cambridge C2.
- **`/gym`** — jurnal de antrenamente: adaugă sesiuni (Sală / Box / Înot), exerciții cu seturi (greutate × repetări), serie de zile consecutive, volum total, istoric.

Toate datele se salvează în `localStorage`-ul browserului — nu există backend sau bază de date. Datele rămân doar pe dispozitivul și browserul pe care le introduci.

## Rulare locală

```bash
npm install
npm run dev
```

Deschide [http://localhost:3000](http://localhost:3000).

## Deploy pe Vercel

1. Pune codul pe GitHub (vezi mai jos).
2. Mergi pe [vercel.com/new](https://vercel.com/new), conectează-ți contul GitHub și alege acest repo.
3. Vercel detectează automat Next.js — lasă setările implicite și apasă **Deploy**.
4. La fiecare `git push` pe branch-ul principal, Vercel redeployează automat.

## Push pe GitHub (dacă pornești de aici)

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

## Tehnologii

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · localStorage pentru persistență
