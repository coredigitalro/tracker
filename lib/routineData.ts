export type DayKey = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

export const DAYS: { key: DayKey; label: string }[] = [
  { key: "mon", label: "Luni" },
  { key: "tue", label: "Marți" },
  { key: "wed", label: "Miercuri" },
  { key: "thu", label: "Joi" },
  { key: "fri", label: "Vineri" },
  { key: "sat", label: "Sâmbătă" },
  { key: "sun", label: "Duminică" },
];

export type Block = {
  id: string;
  time: string;
  slots: Partial<Record<DayKey, string>>;
};

export type Phase = {
  id: string;
  index: number;
  name: string;
  window: string;
  summary: string;
  accent: "amber" | "sage" | "rust";
  blocks: Block[];
};

export const PHASES: Phase[] = [
  {
    id: "phase1",
    index: 1,
    name: "Auto școală în curs",
    window: "Acum → auto școală gata (~2-3 luni)",
    summary:
      "Cea mai încărcată fază. Auto școala primește orele libere, sala scade la 3x/săpt ca să protejăm consistența fără să concureze pe timp.",
    accent: "rust",
    blocks: [
      {
        id: "morning",
        time: "Dimineață",
        slots: { mon: "Matematică ASE — 1h", tue: "Matematică ASE — 1h", wed: "Matematică ASE — 1h", thu: "Matematică ASE — 1h", fri: "Matematică ASE — 1h", sat: "Matematică ASE — 2h", sun: "Recapitulare ușoară" },
      },
      {
        id: "school",
        time: "Program școală",
        slots: { mon: "Liceu", tue: "Liceu", wed: "Liceu", thu: "Liceu", fri: "Liceu" },
      },
      {
        id: "autoscoala",
        time: "După școală",
        slots: { mon: "Auto școală — teorie 30 min", tue: "Auto școală — oră condus", wed: "Auto școală — teorie 30 min", thu: "Auto școală — oră condus", fri: "Auto școală — teorie 30 min", sat: "Auto școală — oră condus" },
      },
      {
        id: "business",
        time: "Business (2-4h)",
        slots: { mon: "Business", tue: "Business", wed: "Business", thu: "Business", fri: "Business", sat: "Business (scurt)", sun: "Business (scurt)" },
      },
      {
        id: "evening",
        time: "Seara",
        slots: { mon: "Sală", tue: "Rest", wed: "Sală", thu: "Rest", fri: "Sală", sat: "Înot", sun: "Română / Biologie — 1.5h" },
      },
      {
        id: "night",
        time: "Înainte de somn",
        slots: { mon: "Citit 20 min", tue: "Citit 20 min", wed: "Citit 20 min", thu: "Citit 20 min", fri: "Citit 20 min", sat: "Citit 20 min", sun: "Citit 20 min" },
      },
    ],
  },
  {
    id: "phase2",
    index: 2,
    name: "După auto școală",
    window: "Auto școală gata → Noiembrie",
    summary:
      "Orele eliberate merg direct în Matematică ASE și Bac. Sala revine la volumul complet, 5x pe săptămână.",
    accent: "sage",
    blocks: [
      {
        id: "morning",
        time: "Dimineață",
        slots: { mon: "Matematică ASE — 1.5h", tue: "Matematică ASE — 1.5h", wed: "Matematică ASE — 1.5h", thu: "Matematică ASE — 1.5h", fri: "Matematică ASE — 1.5h", sat: "Matematică ASE — 2.5h + test grilă", sun: "Rest" },
      },
      {
        id: "school",
        time: "Program școală",
        slots: { mon: "Liceu", tue: "Liceu", wed: "Liceu", thu: "Liceu", fri: "Liceu" },
      },
      {
        id: "business",
        time: "Business (2-4h)",
        slots: { mon: "Business", tue: "Business", wed: "Business", thu: "Business", fri: "Business", sat: "Business", sun: "Business (scurt)" },
      },
      {
        id: "evening",
        time: "Seara",
        slots: { mon: "Sală", tue: "Română / Biologie — 1h", wed: "Sală", thu: "Română / Biologie — 1h", fri: "Sală", sat: "Înot", sun: "Română / Biologie — 2h" },
      },
      {
        id: "night",
        time: "Înainte de somn",
        slots: { mon: "Citit 20-30 min", tue: "Citit 20-30 min", wed: "Citit 20-30 min", thu: "Citit 20-30 min", fri: "Citit 20-30 min", sat: "Citit 20-30 min", sun: "Citit 20-30 min" },
      },
    ],
  },
  {
    id: "phase3",
    index: 3,
    name: "Din Noiembrie — box adăugat",
    window: "Noiembrie →",
    summary:
      "Box 2-3x/săpt. Sala scade la 3x ca să protejăm recuperarea — boxul singur ține condiția fizică sus. C2 la maxim de intensitate.",
    accent: "amber",
    blocks: [
      {
        id: "morning",
        time: "Dimineață",
        slots: { mon: "Matematică ASE — 1.5h", tue: "Matematică ASE — 1.5h", wed: "Matematică ASE — 1.5h", thu: "Matematică ASE — 1.5h", fri: "Matematică ASE — 1.5h", sat: "Matematică ASE — 2h + test grilă", sun: "Rest" },
      },
      {
        id: "school",
        time: "Program școală",
        slots: { mon: "Liceu", tue: "Liceu", wed: "Liceu", thu: "Liceu", fri: "Liceu" },
      },
      {
        id: "business",
        time: "Business (2-4h)",
        slots: { mon: "Business", tue: "Business", wed: "Business", thu: "Business", fri: "Business", sat: "Business", sun: "Business (scurt)" },
      },
      {
        id: "evening",
        time: "Seara",
        slots: { mon: "Box", tue: "Sală", wed: "Box", thu: "Sală", fri: "Box", sat: "Sală / Înot alternativ", sun: "Română / Biologie — 2h" },
      },
      {
        id: "night",
        time: "Înainte de somn",
        slots: { mon: "Citit 20-30 min", tue: "Citit 20-30 min", wed: "Citit 20-30 min", thu: "Citit 20-30 min", fri: "Citit 20-30 min", sat: "Citit 20-30 min", sun: "Citit 20-30 min" },
      },
    ],
  },
];

export type MathBlock = {
  id: string;
  title: string;
  scope: string;
  topics: string[];
};

export const MATH_BLOCKS: MathBlock[] = [
  {
    id: "b1",
    title: "Bloc 1 — Fundamente",
    scope: "clasa IX-X",
    topics: [
      "Mulțimi și logică matematică, module, intervale",
      "Funcții, șiruri, progresii aritmetice/geometrice",
      "Funcția de gradul I și II — grafic, semn, Viète",
      "Puteri, radicali, logaritmi",
      "Funcția exponențială/logaritmică, ecuații iraționale/exp/log",
      "Numărare — permutări, aranjamente, combinări",
    ],
  },
  {
    id: "b2",
    title: "Bloc 2 — Algebră liniară",
    scope: "clasa XI",
    topics: [
      "Matrice — operații, determinanți",
      "Sisteme liniare, metoda Cramer",
      "Rangul unei matrice",
      "Kronecker-Capelli, Rouché",
    ],
  },
  {
    id: "b3",
    title: "Bloc 3 — Analiză matematică",
    scope: "clasa XI-XII · cel mai mare bloc",
    topics: [
      "Limite de șiruri și funcții, limite remarcabile",
      "Asimptote verticale, orizontale, oblice",
      "Funcții continue, proprietatea lui Darboux",
      "Derivate, tangenta, regulile lui l'Hôpital",
      "Studiul funcțiilor cu derivate — monotonie, extreme, concavitate",
    ],
  },
  {
    id: "b4",
    title: "Bloc 4 — Integrale",
    scope: "clasa XII · studiat ultimul",
    topics: [
      "Primitive — integrare prin părți și substituție",
      "Integrala definită — Leibniz-Newton",
      "Descompunere în fracții simple",
    ],
  },
];

export type SubjectCard = {
  id: string;
  name: string;
  accent: "amber" | "sage" | "rust";
  points: string[];
};

export const BAC_SUBJECTS: SubjectCard[] = [
  {
    id: "romana",
    name: "Română",
    accent: "rust",
    points: [
      "Listă canonică de texte + eseu structurat pe gen/specie literară",
      "Alternează: o săptămână studiu text, o săptămână eseu cronometrat",
      "Subiecte reale de pe subiecte.edu.ro, corectate după barem",
    ],
  },
  {
    id: "biologie",
    name: "Biologie",
    accent: "sage",
    points: [
      "Confirmă cu profesorul: anatomie (cls. XI) sau genetică (cls. XII)",
      "Alternează: săptămână de conținut, săptămână de test din subiecte vechi",
    ],
  },
  {
    id: "matematica",
    name: "Matematică (bac)",
    accent: "amber",
    points: [
      "Acoperită de blocurile ASE de mai sus — fără slot separat",
      "Syllabus bac e subset din syllabus admitere ASE",
    ],
  },
];

export const C2_PAPERS = [
  { name: "Reading & Use of English", weight: "40%", time: "90 min", focus: "Cel mai mare procent — 2x/săpt exerciții cronometrate" },
  { name: "Writing", weight: "20%", time: "90 min", focus: "1x/săpt eseu complet 240-280 cuvinte, comparat cu model" },
  { name: "Listening", weight: "20%", time: "~40 min", focus: "1x/săpt test complet, ascultare dublă, timp real" },
  { name: "Speaking", weight: "20%", time: "~16 min", focus: "1x/săpt practică cu voce tare, ideal cu partener" },
];
