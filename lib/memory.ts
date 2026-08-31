"use client";

/**
 * Stratul central de memorie al aplicației.
 *
 * Toate datele (program, sală, business, sănătate) se salvează automat
 * în localStorage sub chei cu prefixul `regim:`. Fișierul ăsta adună
 * totul într-un singur loc ca să poți:
 *  - exporta un backup complet (JSON) pe care îl salvezi unde vrei
 *  - importa backup-ul pe alt dispozitiv sau după ce ștergi browserul
 *  - vedea când s-a salvat ultima dată
 *
 * Important: datele NU pleacă de pe dispozitivul tău. Nu există server
 * sau bază de date — dacă ștergi datele browserului fără backup, se pierd.
 */

export const STORAGE_PREFIX = "regim:";
export const LAST_SAVED_KEY = "regim:__last-saved";

export type BackupFile = {
  app: "regim";
  version: 1;
  exportedAt: string;
  data: Record<string, unknown>;
};

/** Marchează momentul ultimei salvări. Apelat automat la fiecare scriere. */
export function touchLastSaved() {
  try {
    window.localStorage.setItem(LAST_SAVED_KEY, new Date().toISOString());
  } catch {
    // storage plin sau blocat — ignorăm, nu e critic
  }
}

export function getLastSaved(): string | null {
  try {
    return window.localStorage.getItem(LAST_SAVED_KEY);
  } catch {
    return null;
  }
}

/** Strânge toate cheile `regim:` într-un singur obiect. */
export function collectAll(): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  try {
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (!key || !key.startsWith(STORAGE_PREFIX)) continue;
      if (key === LAST_SAVED_KEY) continue;
      const raw = window.localStorage.getItem(key);
      if (raw === null) continue;
      try {
        out[key] = JSON.parse(raw);
      } catch {
        out[key] = raw;
      }
    }
  } catch {
    // ignorăm
  }
  return out;
}

export function buildBackup(): BackupFile {
  return {
    app: "regim",
    version: 1,
    exportedAt: new Date().toISOString(),
    data: collectAll(),
  };
}

/** Descarcă backup-ul ca fișier .json. */
export function downloadBackup() {
  const backup = buildBackup();
  const blob = new Blob([JSON.stringify(backup, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const stamp = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `regim-backup-${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export type ImportResult =
  | { ok: true; keysRestored: number }
  | { ok: false; error: string };

/**
 * Restaurează dintr-un backup. Suprascrie cheile existente cu cele din
 * fișier, dar nu șterge cheile care nu apar în backup — deci un backup
 * mai vechi nu îți pierde datele nou adăugate între timp la alte secțiuni.
 */
export function restoreBackup(json: string): ImportResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch {
    return { ok: false, error: "Fișierul nu e un JSON valid." };
  }

  const backup = parsed as Partial<BackupFile>;
  if (backup?.app !== "regim" || typeof backup.data !== "object" || !backup.data) {
    return {
      ok: false,
      error: "Fișierul nu pare a fi un backup Regim.",
    };
  }

  let count = 0;
  try {
    for (const [key, value] of Object.entries(backup.data)) {
      if (!key.startsWith(STORAGE_PREFIX)) continue;
      window.localStorage.setItem(key, JSON.stringify(value));
      count += 1;
    }
  } catch {
    return { ok: false, error: "Nu am putut scrie în stocarea browserului." };
  }

  touchLastSaved();
  return { ok: true, keysRestored: count };
}

/** Șterge toate datele Regim. Ireversibil. */
export function wipeAll(): number {
  const keys: string[] = [];
  try {
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith(STORAGE_PREFIX)) keys.push(key);
    }
    keys.forEach((k) => window.localStorage.removeItem(k));
  } catch {
    return 0;
  }
  return keys.length;
}
