# Regim

Dashboard personal pentru programul zilnic — școală, admitere ASE Cibernetică, auto școală, sală/box, business și pregătire C2. Include o aplicație separată de jurnal pentru sală.

## Ce conține

- **`/`** — programul pe faze (acum / după auto școală / din noiembrie), grilă săptămânală cu bife care se salvează local, planurile pentru Matematică ASE, Bac și C2, plus un buton AI care analizează ce ai bifat/nu ai bifat săptămâna asta și dă sugestii.
- **`/gym`** — antrenamente (Sală / Box / Înot) cu exerciții, seturi și greutăți; măsurători de înălțime și greutate cu grafice de evoluție; serie de zile consecutive, volum total; buton AI care generează planul următorului antrenament pe baza istoricului tău real.
- **`/business`** — tabel de clienți (preț, încasat, progres, etapă) cu editare direct în tabel; matrice de procente (încasat vs. contractat, rată de conversie, muncă livrată ponderat după valoare); goluri cu bară de progres și listă de idei.
- **`/sanatate`** — jurnal de observații: ce ai remarcat, când, cât de intens, în ce context. Detectează automat ce se repetă, ca să ai ce spune concret la medic. Nu e instrument de diagnostic și nu e conectat la AI.
- **`/chat`** — chat liber cu AI-ul, pentru orice întrebare.
- **`/date`** — memoria aplicației: vezi ce ai salvat și când, descarci backup complet (JSON), restaurezi pe alt dispozitiv, sau ștergi tot.

### Salvare automată

Nu există buton de „salvează" — tot ce introduci se scrie imediat în `localStorage`-ul browserului, iar pagina `/date` îți arată momentul ultimei salvări.

Datele stau **doar pe dispozitivul tău**. Nu există server sau bază de date, deci nimic nu pleacă nicăieri — dar dacă ștergi datele browserului sau schimbi telefonul, se pierd. Descarcă periodic un backup din `/date`, și îl poți importa oriunde.

Cererile către AI trec printr-un API route server-side, deci cheile Groq nu ajung niciodată în browser.

## AI — Groq

Aplicația folosește [Groq](https://groq.com) (Llama 3.3 70B) pentru cele trei funcții AI. E gratuit pentru volum moderat.

1. Creează un cont pe [console.groq.com](https://console.groq.com/keys) și generează o cheie API.
2. Copiază `.env.local.example` în `.env.local` și pune cheia la `GROQ_API_KEY_1`.
3. (Opțional) Generează o a doua cheie — de pe alt cont sau alt proiect — și pune-o la `GROQ_API_KEY_2`. Aplicația alternează automat între cele două ca să nu lovești rate-limit-ul unei singure chei; dacă una eșuează, încearcă automat cealaltă.
4. Local: variabilele din `.env.local` sunt citite automat de `npm run dev`.
5. Pe Vercel: **Settings → Environment Variables**, adaugă `GROQ_API_KEY_1` (și `GROQ_API_KEY_2` dacă o ai), apoi redeployează.

Dacă nu configurezi nicio cheie, restul aplicației funcționează normal — doar butoanele AI arată un mesaj explicativ în loc să răspundă.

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
